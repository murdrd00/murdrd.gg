# Everything shown on the site. Add a project here, then run:  python3 build.py
#
# name, short, kind  full name, short name, and one line saying what sort of thing it is
# blurb, points      what it is and a few things it does
# status             one short line on where it's at ("" to hide it)
# links              (label, url) pairs
# shots              (image path, description) pairs; the build shrinks and embeds them
# look               "tv", "touchbar", "ds", or anything else for a plain page
# install            "" or a command to show with a Copy button

# ---- About you. Anything left as "" is simply left off the page.
HEADLINE = "Things I've made."
INTRO = "Apps and experiments for the TV, the phone, the Touch Bar and the PC."
ABOUT = [
    "I work in I.T. These are some of the things I've made.",
]
BORN = (2001, 1, 17)   # year, month, day: the age on the page goes up by itself
FACTS = [
    ("Age", "{age}"),
    ("Based in", "Virginia, USA"),
    ("Work", "I.T."),
    ("Contact", ""),
]
# (name, what to show, link). With no link, clicking copies the name instead.
SOCIALS = [
    ("X", "murdrd00", "https://x.com/murdrd00"),
    ("YouTube", "@murdrd", "https://www.youtube.com/@murdrd"),
    ("destiny.gg", "murdrd", "https://www.destiny.gg/u/murdrd"),
    ("Discord", "murdrd", ""),
]

HANDLE = "murdrd"
GITHUB = "https://github.com/murdrd00"

PROJECTS = [
    {
        "id": "dgg",
        "name": "DGG for Apple TV and iPhone",
        "short": "DGG",
        "kind": "Apple TV and iPhone app",
        "blurb": "Destiny.gg as a real app: the Big Screen embeds, the streams and live chat, "
                 "on the TV or in your pocket.",
        "status": "Still in development, with no builds to install yet. "
                  "An unofficial fan project, not affiliated with destiny.gg.",
        "points": [
            "Chat with emotes, flairs, combos and polls",
            "Switch embeds with a swipe",
            "Video beside chat when you turn the phone sideways",
            "Audio only, for the lock screen and the car",
        ],
        "links": [
            ("Apple TV code", "https://github.com/murdrd00/dgg-tv"),
            ("iPhone code", "https://github.com/murdrd00/dgg-ios"),
        ],
        "shots": [
            ("assets/shots/dgg_tv_stream.png", "Apple TV: a stream with chat over the video"),
            ("assets/shots/dgg_tv_home.png", "Apple TV: the list of live embeds beside chat"),
            ("assets/shots/dgg_ios_watching.png", "iPhone: a stream with chat underneath"),
            ("assets/shots/dgg_ios_audio.png", "iPhone: audio only, with a poll, in light mode"),
            ("assets/shots/dgg_ios_landscape.png", "iPhone sideways: video beside chat"),
        ],
        "note": "Screenshots are staged with sample chat and viewer counts.",
        "look": "tv",
        "extra": "",
        "install": "",
    },
    {
        "id": "touchbar",
        "name": "Touchbar Claude",
        "short": "Touchbar Claude",
        "kind": "A MacBook Touch Bar companion",
        "blurb": "A little Claude on the MacBook Touch Bar who acts out what Claude Code is doing, "
                 "and turns its questions into buttons you can tap.",
        "status": "Based on nokzon/touchbar-claude. Needs a Mac with a Touch Bar.",
        "points": [
            "A different animation for reading, searching, editing and more",
            "Your 5-hour and weekly limits, one tap away",
            "Grows a new plant every day",
            "Switches his lamp off when the Touch Bar dims",
        ],
        "links": [("Code and screenshots", "https://github.com/murdrd00/touchbar-claude")],
        "shots": [
            ("assets/shots/touchbar_status.png", "Searching, needs you, done, and the details view"),
        ],
        "note": "",
        "look": "touchbar",
        "extra": "clawd",
        "install": "curl -fsSL https://raw.githubusercontent.com/murdrd00/touchbar-claude/main/setup.sh | bash",
    },
    {
        "id": "cod",
        "name": "Black Ops DS, recompiled",
        "short": "Black Ops DS",
        "kind": "A DS game, rebuilt for PC",
        "blurb": "Call of Duty: Black Ops for the Nintendo DS, rebuilt as a fully playable PC game. "
                 "It's recompiled from the game's own code, not emulated.",
        "status": "Not affiliated with Activision. No game files are shared: you would need your own copy.",
        "points": [
            "The game's own code, translated to C ahead of time",
            "Fully playable on PC",
        ],
        "links": [],  # the repository is private
        "shots": [
            ("assets/shots/cod_mainmenu_populated.png", "The main menu, drawn by the recompiled game"),
            ("assets/shots/cod_first_text_rendered.png", "Choosing a control scheme"),
            ("assets/shots/cod_campaign_prompt.png", "The campaign prompt, with mission art"),
        ],
        "look": "ds",
        "extra": "",
        "install": "",
    },
]
