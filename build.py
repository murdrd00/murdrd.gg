#!/usr/bin/env python3
"""Builds index.html: one file with every style, script and image inside it,
so nothing arrives late. Needs cwebp (brew install webp)."""
import base64
import datetime
import html
import json
import pathlib
import struct
import subprocess
import tempfile
import urllib.parse

from projects import (ABOUT, ABOUT_TITLE, BORN, GAMES, GAMES_TITLE, GITHUB, HANDLE, HEADLINE, INTRO, PROJECTS,
                      SOCIALS)

ROOT = pathlib.Path(__file__).parent
esc = html.escape


def uri(path, kind="webp"):
    return f"data:image/{kind};base64," + base64.b64encode(path.read_bytes()).decode()


def image(path, alt, cls=""):
    """Shrink, embed, and size an <img> so nothing shifts as the page draws."""
    src = ROOT / path
    head = src.read_bytes()[:24]
    png = head[:4] == b"\x89PNG"
    w, h = struct.unpack(">II", head[16:24]) if png else (0, 0)
    target = 600 if png and h > w else 1400
    size = [] if png and w <= target else ["-resize", str(target), "0"]
    with tempfile.TemporaryDirectory() as tmp:
        out = pathlib.Path(tmp) / "o.webp"
        subprocess.run(["cwebp", "-quiet", "-q", "84", *size, str(src), "-o", str(out)], check=True)
        info = subprocess.run(["webpinfo", str(out)], capture_output=True, text=True, check=True).stdout
        data = uri(out)
    dim = dict(l.strip().split(": ") for l in info.splitlines() if l.strip().startswith(("Width:", "Height:")))
    return (f'<img class="{cls}" src="{data}" width="{dim["Width"]}" height="{dim["Height"]}" '
            f'alt="{esc(alt)}" draggable="false">')


def still(name, crop=()):
    """A picture held on screen in the app demos."""
    with tempfile.TemporaryDirectory() as tmp:
        out = pathlib.Path(tmp) / "o.webp"
        subprocess.run(["cwebp", "-quiet", "-q", "80", *crop, "-resize", "640", "0", str(ROOT / "assets" / "shots" / name),
                        "-o", str(out)], check=True)
        return uri(out)


def emotes():
    """The chat emotes that pop up on the DGG page: name -> [data, width, height, frames]."""
    out = {}
    for path in sorted((ROOT / "assets" / "emotes").iterdir()):
        head = path.read_bytes()[:24]
        gif = path.suffix == ".gif"
        w, h = struct.unpack("<HH", head[6:10]) if gif else struct.unpack(">II", head[16:24])
        frames = w // h if path.stem == "OOOO" else 1   # a strip of square frames
        out[path.stem] = [uri(path, "gif" if gif else "png"), w // frames, h, frames]
    # glorp isn't stored here: [address, width, height, frames shown (the first), width of its whole strip]
    out["glorp"] = ["https://cdn.destiny.gg/4.68.0/emotes/691a4c80becd1.png", 28, 28, 1, 308]
    return out


def links(p):
    return "".join(f'<a class="button" href="{esc(u)}">{esc(l)}</a>' for l, u in p["links"])


ICON = {
    "tv": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
          '<rect x="2.5" y="4" width="19" height="12.5" rx="2.2"/><path d="M8.5 20.5h7M12 16.5v4"/></svg>',
    "mac": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
           '<rect x="3.5" y="4.5" width="17" height="11.5" rx="1.6"/><path d="M1.5 19.5h21"/></svg>',
    "phone": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
             '<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.5 5.6h3"/></svg>',
}


def point(x):
    if isinstance(x, tuple):   # led by one or more device icons
        icons = x[0] if isinstance(x[0], tuple) else (x[0],)
        return f'<li class="dev"><span class="devs">{"".join(ICON[i] for i in icons)}</span>{esc(x[1])}</li>'
    return f"<li>{esc(x)}</li>"


def friend(p):
    if not p.get("friend"):
        return ""
    before, name, after, url = p["friend"]
    return (f'<p class="friend"><button type="button" class="glorp" aria-label="glorp"></button><span class="chat-combo"></span><span>{esc(before)} '
            f'<a href="{esc(url)}">{esc(name)}</a> {esc(after)}</span></p>')


def ask(p):
    if not p.get("ask"):
        return ""
    question, to, topic = p["ask"]
    return (f'<form class="ask" data-to="{esc(to)}" data-topic="{esc(topic)}"><input name="idea" maxlength="80" autocomplete="off" placeholder="{esc(question)}" aria-label="{esc(question)}">'
            '<input name="_honey" class="honey" tabindex="-1" autocomplete="off" aria-hidden="true">'
            '<button type="submit" class="button" hidden>Send</button><span class="note" role="status"></span></form>')


def words(p, title):
    status = f'<p class="status">{esc(p["status"])}</p>' if p["status"] else ""
    head = ask(p) or f'<h1>{title}</h1>'   # an app still without a name asks for one where the name would be
    return (f'{head}<p class="blurb">{esc(p["blurb"])}</p>{friend(p)}'
            f'<ul>{"".join(point(x) for x in p["points"])}</ul>'
            + (f'<p class="links">{links(p)}</p>' if p["links"] else "") + status)


def progress(p):
    """One big number and a segmented bar, for a project that's still being built."""
    n = p["progress"]["percent"]
    segs = "".join(f'<i{" class=on" if (i + 1) * 5 <= n else ""} style="--i:{i}"></i>' for i in range(20))
    return (f'<div class="progress"><div class="head"><span class="pct">{n}<small>%</small></span><span class="lbl">complete</span></div>'
            f'<div class="meter" role="img" aria-label="{n} percent complete">{segs}</div></div>')


def loadpage(p):
    """The whole page is one loading bar, a segment per stage: hover one (or arrow along them) to read what it is."""
    n = p["progress"]["percent"]
    segs, spans, start, now = [], [], 0, False
    for label, upto in p["progress"]["stages"]:
        span = upto - start
        if upto <= n:
            state, fill = "done", 1
        else:   # everything left is one block, named only for the stage being worked on now
            span = 100 - start
            state, fill, now = "now", (n - start) / span, True
        shown = label if state == "done" else ""   # only finished stages are named; what is left is just dots
        segs.append(f'<i class="{state}" data-l="{esc(shown)}" data-len="{len(label)}" data-at="{start}" style="--i:{len(segs)};--f:{fill:.2f}"></i>')
        spans.append(f"{span}fr")
        start = upto
        if now:
            break
    return (f'<div class="lp">'
            f'<div class="lp-head"><h1>{esc(p["name"])}</h1><span class="lp-pct" data-n="{n}">{n}<small>%</small></span></div>'
            f'<div class="lp-bar" tabindex="0" role="img" aria-label="{n} percent done" style="grid-template-columns:{" ".join(spans)}">'
            f'{"".join(segs)}<b class="lp-ghost"></b><b class="lp-shine" style="--p:{n}"></b></div>'
            f'<p class="lp-read"><span class="k">&gt;</span> <span class="lp-out" aria-live="polite"></span><span class="lp-cur">_</span></p>'
            f'<p class="lp-sub">{esc(p["blurb"])} Bring your own ROM.</p></div>')


def view(p):
    shots = [(image(path, alt), alt) for path, alt in p["shots"]]
    look = p["look"]
    if p.get("progress"):
        body = loadpage(p)
    elif look == "tv":
        heading, details = words(p, p["name"]).split("<ul>", 1)
        # the TV or the Mac (one at a time, the TV first) beside the phone, then Glorp's themes for all of them
        switch = (f'<div class="device-switch" role="group" aria-label="Show"><button type="button" data-show="phone" aria-pressed="false" title="iPhone">{ICON["phone"]}</button>'
                  f'<button type="button" data-show="tv" aria-pressed="true" title="Apple TV">{ICON["tv"]}</button>'
                  f'<button type="button" data-show="mac" aria-pressed="false" title="Mac">{ICON["mac"]}</button></div>')
        body = ('<div class="devices-row" data-show="tv"><div class="big"><div class="slot-tv"><div data-tv></div></div>'
                '<div class="slot-mac"><div class="mb-fit"><div class="macbook"><div class="mb-frame"><div class="mb-screen"><div class="mb-scaled">'
                '<div class="mb-menubar"></div><div class="mb-desk"><div data-phone="mac"></div></div></div></div></div><div class="mb-base"></div></div></div></div>' + switch + '</div>'
                '<div class="demo"><div class="stage"><div data-phone="full"></div></div>'
                '</div></div>'
                f'<div class="about-apps"><div class="words">{heading}</div><div class="words"><ul>{details}</div></div>')
    elif look == "touchbar":
        acts = ["Read", "Search", "Edit", "Run tests", "Ask you", "Finish",
                "Juggle", "Coffee", "Dance", "Shades", "Bubbles"]
        chips = "".join(f'<button type="button" data-act="{n}">{a}</button>' for n, a in enumerate(acts))
        install = ""
        if p["install"]:
            install = (f'<div class="install"><code>{esc(p["install"])}</code>'
                       '<button type="button" class="copy">Copy</button></div>')
        body = (f'<div class="bar"><canvas class="clawd" width="1200" height="120" aria-label="Clawd on the Touch Bar"></canvas></div>'
                f'<div class="chips" role="group" aria-label="Choose what Clawd does">{chips}</div>'
                f'<div class="split"><div class="words">{words(p, esc(p["name"]))}</div>'
                f'<div class="extra">{"".join(s for s, _ in shots)}{install}</div></div>')
    else:
        heading = "Black Ops DS, recompiled" if look == "ds" else esc(p["name"])
        body = (f'<div class="split"><div class="words">{words(p, heading)}</div>'
                f'<div class="captures">{"".join(s for s, _ in shots)}</div></div>')
    return (f'<section class="view page {esc(look)}" id="{p["id"]}" data-title="{esc(p["short"])}">'
            f'<div class="wrap">{body}</div></section>')


def tile(p):
    """A project's door on the main page."""
    look = p["look"]
    if p.get("progress"):
        art = (f'<span class="soon-mark" style="--skull:url({uri(ROOT / "assets" / "bods-skull.png", "png")})"></span>'
               f'<span class="tile-pct">{p["progress"]["percent"]}% complete</span>')
    elif look == "tv":   # both apps, drawn by sim.js and sharing one chat
        art = ('<span class="suite" inert aria-hidden="true"><span class="suite-mac"><span class="macbook mini-book"><span class="mb-frame"><span class="mb-screen">'
               '<span class="mb-menubar"><b>*****</b><i class="mb-clock"></i></span><span class="mb-desk" data-phone="mac-mini"></span></span></span>'
               '<span class="mb-base"></span></span></span><span data-tv></span>'
               '<span class="suite-phone" data-phone="mini"></span></span>')
    elif look == "touchbar":
        art = '<span class="mini"><canvas class="clawd" width="316" height="120"></canvas></span>'
    else:
        art = image(p["shots"][0][0], "", "capture") if p["shots"] else ""
    return (f'<a class="tile {esc(look)}" href="#{p["id"]}"><strong>{esc(p["short"])}</strong>'
            f'<span class="kind">{esc(p["kind"])}</span><span class="art">{art}</span></a>')


def age():
    """The age today, wrapped so the page can keep it right after it's built."""
    year, month, day = BORN
    today = datetime.date.today()
    years = today.year - year - ((today.month, today.day) < (month, day))
    return f'<span data-born="{year}-{month}-{day}">{years}</span>'


def social(name, shown, url):
    inner = f"<b>{esc(name)}</b> {esc(shown)}"
    if url:
        return f'<a href="{esc(url)}" rel="me noopener">{inner}</a>'
    return f'<button type="button" data-copy="{esc(shown)}">{inner}</button>'


def pixels(rows, colours):
    """A little pixel picture from rows of letters; '.' is empty."""
    cells = "".join(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{colours[c]}"/>'
                    for y, row in enumerate(rows) for x, c in enumerate(row) if c != ".")
    return (f'<svg class="icon" viewBox="0 0 {len(rows[0])} {len(rows)}" shape-rendering="crispEdges" '
            f'aria-hidden="true">{cells}</svg>')


ICONS = {
    # a kiwi fruit, cut in half
    "skyblock": pixels(["...bbbbbb...", "..bggggggb..", ".bggkggkggb.", "bggggggggggb", "bgkgwwwwgkgb", "bgggwwwwgggb",
                        "bgkgwwwwgkgb", "bggggggggggb", ".bggkggkggb.", "..bggggggb..", "...bbbbbb..."],
                       {"b": "#7a5230", "g": "#8fce3c", "k": "#14180c", "w": "#f2f7d5"}),
    # a game controller
    "steam": pixels(["..cccccccc..", ".cccccccccc.", "cckcccccrccc", "ckkkcccrcrcc", "cckcccccrccc", "cccccccccccc",
                     "cccc....cccc", ".cc......cc."], {"c": "#c7d5e0", "k": "#1b2838", "r": "#66c0f4"}),
    # a trophy
    "retro": pixels(["gggggggggg", "g.gggggg.g", "g.gwgggg.g", ".ggwggggg.", "..gggggg..", "...gggg...",
                     "....gg....", "....gg....", "..dddddd..", "..dddddd.."], {"g": "#f5c542", "w": "#fff3c4", "d": "#a8741c"}),
    # a sword
    "osrs": pixels(["..........ss", ".........sls", "........sls.", ".......sls..", "......sls...", ".g...sls....",
                    ".gg.sls.....", "..ggls......", "...gg.......", "..h.gg......", ".h...g......", "h..........."],
                   {"s": "#8d949c", "l": "#e6ebf0", "g": "#d8a526", "h": "#7a4b25"}),
}


# the browser tab's icon: our cat, 11 pixels square.
# k black fur, w white, p pink, g her eyes
CAT = [
    "k.........k",
    "kk.......kk",
    "kpkkkwkkkpk",
    "kpkkkwkkkpk",
    ".kkkwwwkkk.",
    "kkkkwwwkkkk",
    "kkkkwwwkkkk",
    "kkkgwwwgkkk",
    "wwpwwkwwpww",
    ".wwwwwwwww.",
    "..wwwwwww..",
]
CAT_COLOURS = {"k": "#3d3a47", "w": "#ffffff", "p": "#ffc4cd", "g": "#e8a92c"}


def favicon():
    """An SVG data address for the tab icon."""
    cells = "".join(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{CAT_COLOURS[c]}"/>'
                    for y, row in enumerate(CAT) for x, c in enumerate(row) if c != ".")
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 11" shape-rendering="crispEdges">{cells}</svg>'
    return "data:image/svg+xml," + urllib.parse.quote(svg)


def game(look, name, who, url, stats, more, note):
    # data-s marks each number so the page can replace it with a newer one
    numbers = "".join(f'<span><b data-s="{esc(k)}">{esc(v)}</b>{esc(k)}</span>' for k, v in stats)
    chips = "".join(f'<span>{esc(k)} <b data-s="{esc(k)}">{esc(v)}</b></span>' for k, v in more)
    return (f'<a class="game {look}" href="{esc(url)}" rel="noopener">{ICONS.get(look, "")}'
            f'<strong>{esc(name)}</strong><em>{esc(who)}<span class="online" hidden></span></em>'
            + (f'<span class="stats">{numbers}</span>' if numbers else "")
            + (f'<span class="more">{chips}</span>' if chips else "")
            + f"<small>{esc(note)}</small></a>")


def about():
    """Only what has been filled in. With nothing yet, there's no About section at all."""
    paragraphs = "".join(f"<p>{esc(t).replace('{age}', age())}</p>" for t in ABOUT if t)
    socials = "".join(social(*s) for s in SOCIALS)
    games = "".join(game(*g) for g in GAMES)
    if not (paragraphs or socials or games):
        return ""
    return (f'<div class="about" id="about"><div class="me"><h2>{esc(ABOUT_TITLE)}</h2>{paragraphs}'
            f'<div class="socials">{socials}</div></div>'
            f'<div class="play"><h3>{esc(GAMES_TITLE)}</h3><div class="games">{games}</div></div></div>')


def build():
    page = (ROOT / "template.html").read_text()
    # the web copy of the iPhone app lives in its own two files
    page = page.replace("{{SIM_CSS}}", (ROOT / "sim.css").read_text()).replace("{{SIM_JS}}", (ROOT / "sim.js").read_text())
    # the stream (cut from the iPhone screenshot), then the other two embeds' start screens
    stills = [still("dgg_ios_watching.png", ("-crop", "44", "159", "746", "420")),
              still("frame_anythingelse.png"), still("frame_dggjams.png"), still("frame_koloss.png"), still("frame_nuddell.png")]
    for n, picture in enumerate(stills):
        page = page.replace("{{STILL%d}}" % n, picture)
    page = page.replace("{{QR}}", (ROOT / "assets" / "qr.json").read_text())
    page = page.replace("{{MACICON}}", uri(ROOT / "assets" / "mac-icon.png", "png"))
    page = page.replace("{{CARD}}", (ROOT / "assets" / "profile-card.json").read_text())
    page = page.replace("{{EMOTE_LIST}}", (ROOT / "assets" / "emote-list.json").read_text())
    page = page.replace("{{VERSION}}", "1.0")
    for key, value in {
        "HANDLE": esc(HANDLE),
        "GITHUB": esc(GITHUB),
        "HEADLINE": esc(HEADLINE),
        "INTRO": esc(INTRO),
        "NAV": "".join(f'<a href="#{p["id"]}">{esc(p["short"])}</a>' for p in PROJECTS),
        "TILES": "".join(tile(p) for p in PROJECTS),
        "VIEWS": "\n".join(view(p) for p in PROJECTS),
        "ABOUT": about(),
        "FAVICON": favicon(),
        "EMOTES": json.dumps(emotes()),
        "PLANTS": uri(ROOT / "assets" / "plants.webp"),   # made by tools/plant.sh
        # made by tools/clawd.sh from the app's own drawing code
        "FRAMES": uri(ROOT / "assets" / "clawd-frames.webp"),
        "WORDS": uri(ROOT / "assets" / "clawd-text.webp"),
    }.items():
        page = page.replace("{{" + key + "}}", value)
    (ROOT / "index.html").write_text(page)
    print(f"index.html  {len(page.encode()) / 1024:.0f} KB")


if __name__ == "__main__":
    build()
