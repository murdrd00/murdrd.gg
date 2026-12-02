"""Builds assets/emote-list.json from destiny.gg's emote stylesheet (saved from the site's Big Screen page).

Each entry is [name, file, width, height, frames, strip_width, milliseconds]:
  - width and height are one frame, as chat shows it
  - frames is 1 for a still emote or a GIF, or the step count of a sprite strip
  - strip_width is the full width of that strip (0 when it isn't one)
  - milliseconds is how long one run through the strip takes

Usage: python3 tools/emote_list.py "path/to/emotes.css"
"""
import json
import pathlib
import re
import sys

css = pathlib.Path(sys.argv[1]).read_text()
css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
rules = {}
for selector, body in re.findall(r"([^{}@]+)\{([^{}]*)\}", css):
    for one in selector.split(","):
        m = re.fullmatch(r"\s*\.emote\.([A-Za-z0-9_]+)\s*", one)
        if not m:
            continue
        props = rules.setdefault(m.group(1), {})
        for key, value in re.findall(r"([a-z-]+)\s*:\s*([^;]+);?", body):
            props[key] = value.strip()

out = []
for name, p in rules.items():
    image = re.search(r'url\("?([^")]+)"?\)', p.get("background-image", ""))
    if not image:
        continue
    px = lambda key, default=0: float(re.match(r"-?[\d.]+", p[key]).group()) if key in p and re.match(r"-?[\d.]+", p[key]) else default
    width, height = px("width"), px("height")
    frames, strip, ms = 1, 0, 0
    steps = re.search(r"steps\((\d+)", p.get("animation", ""))
    size = re.match(r"([\d.]+)px\s+([\d.]+)px", p.get("background-size", ""))
    if steps and int(steps.group(1)) > 1:
        frames = int(steps.group(1))
        seconds = re.search(r"([\d.]+)s", p["animation"])
        ms = round(float(seconds.group(1)) * 1000) if seconds else 1000
        strip = round(float(size.group(1))) if size else round(width * frames)
        if size:
            height = height or float(size.group(2))
            width = width or strip / frames
    elif width > height * 6 and height:   # a sprite strip with no steps animation of its own
        frames = max(1, round(width / height)); strip = round(width); width = strip / frames; ms = frames * 55
    if width and height:
        out.append([name, image.group(1), round(width), round(height), frames, strip, ms])

out.sort(key=lambda e: e[0].lower())
dest = pathlib.Path(__file__).resolve().parent.parent / "assets" / "emote-list.json"
dest.write_text(json.dumps(out, separators=(",", ":")))
print(len(out), "emotes;", sum(1 for e in out if e[4] > 1), "animated strips;", sum(1 for e in out if e[1].endswith(".gif")), "gifs")
for e in out:
    if e[0] in ("Askers", "OOOO", "ALARMA", "FISHIES", "DinkDonk", "WWWaiting", "JARVIS", "Skip", "ShrimpleAs", "hesRight", "bingqilin", "omgBruh", "wcat", "PepoTurtle", "AngelThump"):
        print(e)
