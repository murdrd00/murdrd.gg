#!/usr/bin/env python3
"""Fetches what a visitor's browser can't, and prints it as stats.json. Run by .github/workflows/site.yml.
Anything that fails is left out, and the page keeps the numbers it was built with."""
import datetime
import html
import json
import re
import urllib.request

STEAM = "https://steamcommunity.com/id/murdrd/"
WOM = "https://api.wiseoldman.net/v2/players/murdrd0"
AGENT = {"User-Agent": "murdrd.gg-stats/1.0 (+https://murdrd.gg)"}


def get(url, method="GET"):
    request = urllib.request.Request(url, headers=AGENT, method=method)
    with urllib.request.urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8", "replace")


def text(fragment):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", fragment)).split())


def steam():
    out = {}
    xml = get(STEAM + "?xml=1")
    state = re.search(r"<onlineState>([a-z-]+)</onlineState>", xml)
    if state:
        out["state"] = state.group(1)
    if out.get("state") == "in-game":
        game = re.search(r"<inGameInfo>.*?<gameName><!\[CDATA\[(.*?)\]\]>", xml, re.S)
        if game:
            out["game"] = game.group(1)
    page = get(STEAM)
    level = re.search(r'class="friendPlayerLevelNum">(\d+)<', page)
    if level:
        out["level"] = int(level.group(1))
    counts = r'class="count_link_label">(.*?)</span>.*?class="profile_count_link_total">(.*?)</span>'
    for label, total in re.findall(counts, page, re.S):
        key, total = text(label).lower(), text(total).replace(",", "")
        if key in ("games", "badges", "reviews") and total.isdigit():
            out[key] = int(total)
    names = [text(x) for x in re.findall(r'<div class="game_name">(.*?)</div>', page, re.S)]
    details = [text(x) for x in re.findall(r'<div class="game_info_details">(.*?)</div>', page, re.S)]
    hours = {}
    for name, detail in zip(names, details):
        found = re.search(r"([\d,.]+) hrs on record", detail)
        if found:
            hours[name] = float(found.group(1).replace(",", ""))
    out["hours"] = hours
    return out


def main():
    stats = {"checked": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}
    try:
        stats["steam"] = steam()
    except Exception as error:
        print("steam failed:", error, file=__import__("sys").stderr)
    try:   # ask Wise Old Man to re-read the RuneScape hiscores; the page reads the result itself
        get(WOM, method="POST")
    except Exception as error:
        print("wise old man not refreshed:", error, file=__import__("sys").stderr)
    print(json.dumps(stats))


if __name__ == "__main__":
    main()
