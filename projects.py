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
HEADLINE = "Projects"
INTRO = ""
ABOUT_TITLE = "About me"
ABOUT = [   # {age} is replaced with your age
    "I'm {age}, from Virginia, and I work in I.T.",
]
BORN = (2001, 1, 17)   # year, month, day: the age on the page goes up by itself

# Games: (look, game, who, link, big numbers, small numbers, small print)
# Numbers are (label, value) pairs; either list can be empty.
GAMES_TITLE = "Games"
GAMES = [
    ("skyblock", "Hypixel SkyBlock", "murdrd on Kiwi", "https://sky.shiiyu.moe/stats/murdrd/Kiwi",
     [("SkyBlock level", "185"), ("Networth", "2.15B"), ("Farming", "60"), ("Skill average", "34.00")],
     [("Catacombs", "6"), ("Taming", "52"), ("Enchanting", "49"), ("Carpentry", "40"), ("Mining", "35"),
      ("Combat", "28"), ("Fishing", "23"), ("Foraging", "21"), ("Runecrafting", "18"), ("Alchemy", "17"),
      ("Hunting", "15"), ("Social", "6"), ("Bank", "344.35M"), ("Purse", "18.16M")],
     "From SkyCrypt, November 2026"),
    ("osrs", "Old School RuneScape", "murdrd0", "https://wiseoldman.net/players/murdrd0/",
     [("Combat", "113"), ("Total level", "845"), ("Attack", "97"), ("Strength", "97")],
     [("Hitpoints", "96"), ("Defence", "95"), ("Woodcutting", "74"), ("Sailing", "53"), ("Smithing", "42"),
      ("Construction", "42"), ("Mining", "41"), ("Agility", "37"), ("Crafting", "32"), ("Magic", "28"),
      ("Prayer", "21"), ("Ranged", "20"), ("Fishing", "19"), ("Cooking", "17"), ("Thieving", "17"),
      ("Herblore", "10"), ("Total XP", "43.1M")],
     "From Wise Old Man, November 2026"),
    ("steam", "Steam", "murdrd", "https://steamcommunity.com/id/murdrd/",
     [("Level", "31"), ("Games", "131"), ("Badges", "25"), ("Hours in Lossless Scaling", "281")],
     [("Viscera Cleanup Detail", "14.7 hrs"), ("Rise of the Tomb Raider", "5.4 hrs"), ("Reviews written", "1")],
     "From Steam, November 2026"),
    ("retro", "RetroAchievements", "murdrd", "https://retroachievements.org/user/murdrd",
     [("Points", "343"), ("Achievements", "68"), ("Games started", "9"), ("Member since", "2026")],
     [("Super Mario Sunshine", "17 / 148"), ("Donkey Kong Country", "10 / 71"), ("Black Ops (Wii)", "9 / 46"),
      ("Mario Kart DS", "1 / 132"), ("Casual points", "35")],
     "From RetroAchievements, November 2026"),
]
# (name, what to show, link). With no link, clicking copies the name instead.
SOCIALS = [
    ("X", "murdrd00", "https://x.com/murdrd00"),
    ("YouTube", "@murdrd", "https://www.youtube.com/@murdrd"),
    ("SoundCloud", "murdrd", "https://soundcloud.com/murdrd"),
    ("destiny.gg", "murdrd", "https://www.destiny.gg/u/murdrd"),
    ("Discord", "murdrd", ""),
    ("Email", "contact@murdrd.gg", "mailto:contact@murdrd.gg"),
]

HANDLE = "murdrd"
GITHUB = "https://github.com/murdrd00"

PROJECTS = [
    {
        "id": "dgg",
        # a pointer to the app this one pairs with, shown under the buttons with its emote
        "friend": ("Also check out", "glorp", "by StrawWaffle, where the themes and Glorp sync come from", "https://strawwaffle.dev/glorp/"),
        # in place of the name, a box for name ideas: each is posted to this ntfy.sh topic; subscribe to it in the ntfy app
        # for a notification per idea. The address is only shown if sending fails. No sign-up; anyone who has the topic's
        # name can read what's sent there, so it's a long, unguessable one.
        "ask": ("Have a name for the app?", "contact@murdrd.gg", "murdrd-names-0240c76964a5"),
        "name": "*****",
        "short": "*****",
        "kind": "Native Destiny.gg app for Apple TV, iPhone and Mac",
        "blurb": "Native Destiny.gg app for Apple TV, iPhone, iPad and Mac: every live embed*, chat with emotes, whispers.",
        "status": "*Live streams only. Rumble, Vimeo and VODs don't play, and on Apple TV a YouTube embed opens in "
                  "the YouTube app. Still in development. An unofficial fan project, not affiliated with destiny.gg.",
        "points": [
            (("tv", "phone", "mac"), "Kick, Twitch, AngelThump and Linkers on all three, plus YouTube on iPhone and Mac"),
        ],
        "links": [
            ("tvOS", "https://github.com/murdrd00/dgg-tv"),
            ("iOS", "https://github.com/murdrd00/dgg-ios"),
            ("macOS", "https://github.com/murdrd00/dgg-mac"),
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
        "name": "touchbar claude",
        "short": "touchbar claude",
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
        "name": "black ops ds pc recomp",
        "short": "bods pc recomp",
        "kind": "Native PC and Mac port of the Nintendo DS game",
        "blurb": "A native port of the Nintendo DS game, for PC and Mac.",
        "status": "",
        "points": [],
        "links": [],
        "shots": [],
        # The one number shown, as a big figure and a bar. It's an estimate: change it here, then run build.py.
        "progress": {"percent": 75,
                     # what hovering the bar gives away: each stage and the percent it ends at; anything past the percent shows redacted
                     "stages": [("translate the code", 10), ("rebuild the ds", 20), ("boot to title", 35), ("every menu", 50), ("levels load and draw", 75),
                                ("stay running", 80), ("sound", 85), ("controls", 90), ("pc + mac builds", 95), ("release", 100)]},
        "look": "ds",
        "extra": "",
        "install": "",
    },
]
