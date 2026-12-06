// ---------------------------------------------------------------- the DGG apps, on the page
// Copies of the iPhone and Apple TV apps with one made-up chat between them. Nothing here talks to destiny.gg.
// (Only the emote pictures you haven't seen yet are fetched, from destiny.gg, when the drawer shows them.)
// A line is [name, colour, text, subscriber, embed it was said in (0 Destiny, 1 anythingelse, 2 dggJams)].
var SAMPLE = [["bluecheese", "blue", "ALARMA NEW APP"], ["lurker", "blue", "DinkDonk new app is live"],
  ["porchlight", "teal", "wcat expanding into the Apple ecosystem"], ["sidequest", "grey", "omgBruh no android support"],
  ["halfdome", "leaf", "BINGQILIN the dev is always right"], ["sofaking", "blue", ">still using the website", 0, 1],
  ["chatter42", "grey", "WWWWaiting any second now"], ["couchpotato", "pink", "JARVIS make me a native ***** app for iOS and tvOS"],
  ["livingroom", "grey", "temmieDank i dont get it"], ["remotecontrol", "rainbow", "chat is better on the big screen hesRight"],
  ["nightowl", "blue", "is this coming to android?"], ["sidequest", "grey", "nightowl ShrimpleAs"],
  ["bluecheese", "blue", "seen this before Skip"], ["porchlight", "teal", "CINEMA movie night on koloss", 0, 3],
  ["cautiousbean", "grey", "Aristortle PepoTurtle"], ["lurker", "blue", "OMEGALUL no shot"],
  ["driftwood", "grey", "Aristortle PepoTurtle"], ["halfdome", "leaf", "who put this on"],
  ["couchpotato", "pink", "Aristortle PepoTurtle"], ["livingroom", "grey", "this chat moves fast"], ["sidequest", "grey", "saturday morning cartoons on Nuddell", 0, 4]];
// [name, viewers, title, platform, the picture's own shape when it isn't 16:9 (inside a 16:9 frame, with black bars)]
var EMBEDS = [["Destiny", 69420, "memein' and streamin'", "kick"], ["anythingelse", 636, "News & Politics - Something Else?", "kick"],
  ["dggJams", 3, "DGG Radio", "kick"], ["koloss", 412, "Movie night", "angelthump", "21:9"], ["Nuddell", 1208, "Saturday morning cartoons", "linkers", "4:3"]];
var CONNECTED = EMBEDS.reduce(function (n, e) { return n + e[1]; }, 0).toLocaleString("en-US");   // everyone on every embed
function viewers(i) { return EMBEDS[i][1].toLocaleString("en-US"); }
var COMBOS = ["FISHIES", "OOOO", "AngelThump", "DankWave"];
var STILLS = ["{{STILL0}}", "{{STILL1}}", "{{STILL2}}", "{{STILL3}}", "{{STILL4}}"];
// embeds are listed busiest first, as the apps list them; each list is still kept by the embed's own number
var ORDER = EMBEDS.map(function (e, i) { return i; }).sort(function (a, b) { return EMBEDS[b][1] - EMBEDS[a][1]; });
function inOrder(fn) { var out = []; ORDER.forEach(function (i) { out[i] = fn(EMBEDS[i], i); }); return out; }
function step(from, by) { var n = ORDER.length; return ORDER[(ORDER.indexOf(from || 0) + by + n) % n]; }
function plat(parent, i) { return add(parent, "span", "plat " + EMBEDS[i][3]); }   // the platform's own mark
var CARD = {{CARD}};
var MACICON = "{{MACICON}}";
var QR = {{QR}};
var ALL = {{EMOTE_LIST}}, BY_NAME = {};   // every emote on the site: name, file, width, height
ALL.forEach(function (e) { BY_NAME[e[0]] = e; });
var CDN = "https://cdn.destiny.gg/4.68.0/emotes/";
var sims = [], tvs = [], log = [], light = false;
var PIN = ["Moderator", "leaf", "Be nice to each other DankWave"];

// a poll that starts a few seconds after the page opens, runs, ends and never comes back; both apps show the same one
var G = { poll: null };

// whispers: a few made-up conversations, the same on the phone and the Mac. [mine, text, seconds ago]
var WHISPERS = [
  { nick: "nightowl", unread: 1, msgs: [[0, "did you get the TV app working", 5400], [1, "yeah its on my apple tv now", 5100], [0, "OOOO chat on the big screen", 90]] },
  { nick: "porchlight", unread: 0, msgs: [[0, "whats the app called", 86400], [1, "no name yet", 86000], [0, "WWWWaiting", 85900]] },
  { nick: "koloss", unread: 1, msgs: [[0, "movie night on my angelthump at 9 CINEMA", 3000], [1, "ill be there, the TV crops the black bars now", 2900], [0, "OOOO", 2800]] },
  { nick: "halfdome", unread: 0, msgs: [[1, "the poll on the tv was so clean", 190000], [0, "hesRight", 189000]] }
];
WHISPERS.forEach(function (c) { c.msgs.forEach(function (m) { m[2] = Date.now() - m[2] * 1000; }); });
function ago(t) {
  var s = (Date.now() - t) / 1000;
  return s < 60 ? "now" : s < 3600 ? Math.floor(s / 60) + "m" : s < 86400 ? Math.floor(s / 3600) + "h" : s < 172800 ? "Yesterday" : Math.floor(s / 86400) + "d";
}
function unread() { return WHISPERS.reduce(function (n, c) { return n + c.unread; }, 0); }

// Glorp's themes, from StrawWaffle's app, as the iPhone and Mac apps offer them. Picked on one, they change on all.
var LOOKS = [["Destiny", "Default"], ["Glorp", "Glorp dark", 0, "#0a0f08", "#1b2716", "#b7fa44", "#eef6e4", "#9eb38c", "#8bd450", "#1f2b0f"],
  ["GlorpLight", "Glorp light", 1, "#fbfef5", "#d3e5bb", "#3f7d12", "#1c2a12", "#5d7249", "#4e8f1a", "#eaf7d0"],
  ["DestinyClassic", "destiny.gg classic", 0, "#111111", "#2b2b2b", "#12a0cb", "#dbdbdb", "#8c8c8c", "#6ca528", "#1c2733"],
  ["AerithLight", "Aerith light", 1, "#faf8e8", "#dcd6b8", "#308fd6", "#5a4a38", "#918168", "#55a637", "#e4f6f0"],
  ["AerithDark", "Aerith dark", 0, "#2b3444", "#3b444e", "#7bc3e9", "#f1ecda", "#b6ae98", "#85d28b", "#27463f"]];
var look = 0;
function votesIn(p) { return p.totals.reduce(function (a, b) { return a + b; }, 0); }
function everyone() { return sims.concat(tvs); }
function vote(i) {
  var p = G.poll;
  if (!p || p.mine || p.ended) return;
  p.totals[i]++; p.mine = i + 1;
  everyone().forEach(function (s) { s.sync(); });
}

// an emote by name: the ones built into the page, or the rest from destiny.gg when first shown
function face(name) {
  if (Object.prototype.hasOwnProperty.call(EMOTES, name)) return emote(name);
  var e = BY_NAME[name], n = document.createElement("span");   // [name, file, width, height, frames, strip width, ms per run]
  n.className = "emote"; n.setAttribute("data-name", name);
  n.style.cssText = "width:" + e[2] + "px;height:" + e[3] + "px;background-repeat:no-repeat;background-image:url(" + CDN + e[1] + ")";   // strips stay at their real size: many hold extra frames past the ones stepped through
  if (e[4] > 1) {
    n.classList.add("sprite");
    n.style.setProperty("--end", -e[5] + "px"); n.style.setProperty("--n", e[4]); n.style.setProperty("--ms", e[6] + "ms");
  }
  return n;
}
function known(name) { return Object.prototype.hasOwnProperty.call(EMOTES, name) || Object.prototype.hasOwnProperty.call(BY_NAME, name); }

// Icons drawn to look like the ones the app uses.
function icon(name) {
  var line = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var solid = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">';
  var eye = '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>';
  var star = '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.500l6.3-.8Z"/>';
  var all = {
    eye: line + eye + "</svg>",
    eyeOff: line + eye + '<path d="M4 4l16 16"/></svg>',
    star: line + star + "</svg>", starOn: solid + star + "</svg>",
    mailFill: solid + '<path d="M3.200 6.300 12 12.600l8.800-6.300A2.500 2.500 0 0 0 18.500 5h-13a2.500 2.500 0 0 0-2.300 1.300ZM3 8.300V16.500A2.500 2.500 0 0 0 5.500 19h13a2.500 2.500 0 0 0 2.500-2.500V8.300l-9 6.400Z"/></svg>',
    mail: line + '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.500 8 6 8-6"/></svg>',
    at: line + '<circle cx="12" cy="12" r="3.6"/><path d="M15.600 8.400v4.800a2.400 2.400 0 0 0 4.800 0V12a8.400 8.400 0 1 0-3.300 6.700"/></svg>',
    doc: line + '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8.500 13h7M8.500 17h7"/></svg>',
    gear: solid + '<path fill-rule="evenodd" d="m10 2h4l.5 2.600 1.600.7 2.200-1.5 2.800 2.800-1.5 2.200.7 1.6 2.700.5v4l-2.600.5-.7 1.600 1.5 2.200-2.800 2.800-2.200-1.5-1.600.7-.5 2.700h-4l-.5-2.600-1.6-.7-2.2 1.500-2.800-2.800 1.500-2.200-.7-1.600L1.500 14v-4l2.600-.5.7-1.6-1.5-2.2 2.8-2.8 2.2 1.500 1.6-.7ZM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z"/></svg>',
    // eyes and mouth cut out of the face with evenodd (a mask by id broke wherever the first copy was hidden)
    smile: solid + '<path fill-rule="evenodd" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21ZM8.6 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6.8 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM7.2 13.6Q12 19.9 16.8 13.6L15.3 12.9Q12 17.4 8.7 12.9Z"/></svg>',
    keys: solid + '<path fill-rule="evenodd" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm1 3v2h2V8Zm4 0v2h2V8Zm4 0v2h2V8Zm4 0v2h2V8ZM7 14v2h10v-2Z"/></svg>',
    send: solid + '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4.500 5 5-1.500 1.500-2.400-2.400V18h-2.200v-7.400L8.500 13 7 11.500Z"/></svg>',
    x: line + '<path d="M6 6l12 12M18 6 6 18"/></svg>',
    pause: solid + '<rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
    play: solid + '<path d="M7 4.500v15l12.5-7.500Z"/></svg>',
    phones: line + '<path d="M4 17v-4a8 8 0 0 1 16 0v4"/><rect x="4" y="14" width="4" height="6" rx="1.500" fill="currentColor"/><rect x="16" y="14" width="4" height="6" rx="1.500" fill="currentColor"/></svg>',
    wave: line + '<path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4"/></svg>',
    video: solid + '<path fill-rule="evenodd" d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm5.500 4.500v7l6-3.500Z"/></svg>',
    sun: line + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.800 1.800M17.200 17.200 19 19M19 5l-1.800 1.800M6.800 17.200 5 19"/></svg>',
    moon: solid + '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.5 10.500Z"/></svg>',
    pin: solid + '<path d="M8 3h8l-1.200 6.200L18 12.500V15h-5.200v6L12 22l-.8-1v-6H6v-2.500l3.200-3.300Z"/></svg>',
    back: line + '<path d="m14.500 5-7 7 7 7"/></svg>',
    next: line + '<path d="m9.500 5 7 7-7 7"/></svg>',
    refresh: line + '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 4v4.500h-4.500"/></svg>'
  };
  var span = document.createElement("span"); span.className = "ico"; span.innerHTML = all[name]; return span;
}


function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
function add(parent, tag, cls, text) { var n = make(tag, cls, text); parent.appendChild(n); return n; }
function key(parent, cls, label, picture, fn) {   // a button, usually just an icon
  var b = add(parent, "button", cls); b.type = "button";
  if (label) b.setAttribute("aria-label", label);
  if (picture) b.appendChild(icon(picture));
  if (fn) b.addEventListener("click", function (e) { e.stopPropagation(); fn(b); });
  return b;
}
function chatText(into, text) {   // chat text, with emote names turned into the real emotes, as the site does
  text.split(/(\s+)/).forEach(function (part) {
    if (!part) return;
    if (known(part)) into.appendChild(face(part));
    else into.appendChild(document.createTextNode(part));
  });
}
function clock(d) { return d.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); }

// the site's combo line: the count, then "Hits", which turns into "C-C-C-COMBO" once it stops growing
function comboSet(line, n, settled) {
  var text = $(".chat-combo", line);
  text.className = "chat-combo x" + (n >= 50 ? 50 : n >= 30 ? 30 : n >= 20 ? 20 : n >= 10 ? 10 : n >= 5 ? 5 : 2);
  text.innerHTML = '<i class="count">' + n + '</i> <i class="x">X</i> <i class="hit">Hits</i> <i class="done">C-C-C-COMBO</i>';
  if (settled) { text.classList.add("combo-complete"); return; }
  if (!still) $(".emote", line).animate([{ transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 140 });
  clearTimeout(line.settle);
  line.settle = setTimeout(function () { text.classList.add("combo-complete"); }, 1200);
}
function lineFor(m) {
  var line;
  if (m.combo) {
    line = make("div", "line combo-line"); line.appendChild(face(m.combo)); add(line, "span", "chat-combo");
    comboSet(line, m.count, true);
    return line;
  }
  line = make("div", "line"); line.setAttribute("data-who", m[0]); line.setAttribute("data-embed", m[4] || 0);
  var nick = add(line, "span", "nick" + (m[1] === "rainbow" ? " rainbow" : ""), m[0]);
  if (m[1] !== "rainbow") nick.style.color = "var(--" + m[1] + ")";
  line.appendChild(document.createTextNode(": "));
  chatText(add(line, "span", m[2].charAt(0) === ">" ? "quote" : "said"), m[2]);
  return line;
}
// "Darken other embeds' chat": lines said in an embed you aren't watching go dim; combos are for everyone
function darken(lines, watching, on) {
  Array.prototype.forEach.call(lines.children, function (line) {
    var tag = line.getAttribute("data-embed");
    line.classList.toggle("off", on && watching !== null && tag !== null && +tag !== watching);
  });
}
// something said: every screen on the page gets it, since they're all the same chat
var SPOKE = {};   // who's spoken since the page opened: nick -> { at, colour, embed, said: [[time, text]] }
function spoke(m, at) {
  if (m.combo) return;
  var p = SPOKE[m[0]] = SPOKE[m[0]] || { said: [] };
  p.at = at || Date.now(); p.colour = m[1]; p.embed = m[4] || 0;
  p.said.unshift([p.at, m[2]]); p.said.length = Math.min(p.said.length, 8);
}
function broadcast(m) {
  var entry = m.combo ? { combo: m.combo, count: m.count } : m;
  spoke(entry);
  log.push(entry); if (log.length > 20) log.shift();
  everyone().forEach(function (screen) { screen.say(entry); });
  return entry;
}

// the poll and the pin, drawn the same way for both apps
function drawPoll(box, shut) {
  box.textContent = "";
  var p = G.poll;
  if (!p || p.gone) return false;
  var total = votesIn(p);
  var q = add(box, "div", "pq"); add(q, "span", "", p.question);
  if (shut) key(q, "shut", "Close the poll", "x", shut);
  var meta = add(box, "div", "pm"); add(meta, "span", "", "Poll started by Moderator");
  add(meta, "span", "", total.toLocaleString("en-US") + " votes" + (p.ended ? " · Ended" : ""));
  p.options.forEach(function (name, i) {
    var share = total ? Math.round(p.totals[i] * 100 / total) : 0;
    var row = key(box, "po" + (p.mine === i + 1 ? " mine" : ""), "", null, function () { vote(i); });
    row.style.setProperty("--share", share + "%");
    var top = add(row, "span", "pt");
    add(top, "span", "", (p.mine === i + 1 ? "✓ " : "") + (i + 1) + "  " + name);
    var pct = add(top, "em", "", share + "%"); add(pct, "span", "n", " (" + p.totals[i] + " votes)");
    add(row, "i");
  });
  add(box, "div", "ptimer");
  return true;
}
function mmss(ms) { var s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
function drawTVPoll(box) {   // the Apple TV app's poll: its own header, rows with a share behind them, a bar running down
  box.textContent = "";
  var p = G.poll;
  if (!p || p.gone) return false;
  var total = votesIn(p), head = add(box, "div", "tp-head");
  add(head, "span", "", "Poll · " + total.toLocaleString("en-US") + " vote" + (total === 1 ? "" : "s"));
  add(head, "span", "tp-time", p.ended ? "Ended" : mmss(p.ends - Date.now()));
  add(box, "div", "tp-q", p.question);
  p.options.forEach(function (name, i) {
    var share = total ? Math.round(p.totals[i] * 100 / total) : 0;
    var row = key(box, "tp-row" + (p.mine === i + 1 ? " mine" : ""), "", null, function () { vote(i); });
    row.style.setProperty("--share", (total ? p.totals[i] * 100 / total : 0) + "%");
    add(row, "span", "", name); add(row, "span", "", share + "%");
  });
  if (!p.ended) {
    add(box, "div", "tp-hint", p.mine ? "You voted" : "Click an option to vote");
    add(box, "div", "ptimer");
  }
  return true;
}
function drawPin(box, owner) {
  box.textContent = "";
  if (owner.pinSlot) owner.pinSlot.textContent = "";
  if (owner.pinShut) {
    key(owner.pinSlot || box, "pinback", "Show the pinned message", "pin", function () { owner.pinShut = false; owner.sync(); });
    return;
  }
  var card = add(box, "div", "pincard"), line = lineFor(PIN);
  card.appendChild(line);
  key(card, "pinx", "Hide the pinned message", "pin", function () { owner.pinShut = true; owner.sync(); });
}
function ticks() {   // the bar that runs down while a poll is open
  var p = G.poll;
  if (!p || p.gone) return;
  var share = p.ended ? 0 : Math.max(0, Math.min(1, (p.ends - Date.now()) / p.length)) * 100;
  $$(".ptimer").forEach(function (t) { t.style.setProperty("--share", share + "%"); });
  $$(".tp-time").forEach(function (t) { t.textContent = p.ended ? "Ended" : mmss(p.ends - Date.now()); });
}

function qrCode(which) {
  var q = QR[which], svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "-2 -2 " + (q.n + 4) + " " + (q.n + 4)); svg.setAttribute("class", "qr");
  var back = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  back.setAttribute("x", -2); back.setAttribute("y", -2); back.setAttribute("width", q.n + 4); back.setAttribute("height", q.n + 4); back.setAttribute("fill", "#fff");
  var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", q.d); path.setAttribute("fill", "#000"); path.setAttribute("shape-rendering", "crispEdges");
  svg.appendChild(back); svg.appendChild(path);
  return svg;
}

// the profile card from destiny.gg, as the apps draw it: tap to turn it over
function hash(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h; }
function profile(nick) {
  if (nick === "You" || nick === CARD.name) return CARD;
  var h = hash(nick), joined = new Date(2014 + h % 11, (h >>> 4) % 12, 1 + (h >>> 8) % 27);
  var bios = [null, "here for the debates", "big screen enjoyer", null, "mostly lurking", "watching from the couch"];
  return { name: nick, joined: joined, tier: ["Tier 1 Subscriber", null, "Tier 2 Subscriber", null, "Tier 3 Subscriber"][h % 5],
    team: ["Team PEPE", "Team YEE", null][(h >>> 3) % 3], since: "Member since " + joined.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    fields: [["Nationality", ["United States of America", "Canada", "United Kingdom", "Germany", "Australia", "Sweden"][(h >>> 5) % 6]],
             ["Age", ["18-24", "25-34", "35-44"][(h >>> 7) % 3]], ["Standing", "Normal"]],
    age: ["18-24", "25-34", "35-44"][(h >>> 7) % 3], bio: bios[(h >>> 9) % bios.length], photo: CARD.photo, signature: null,
    number: "DGG-" + ("0000000" + (100000 + h % 900000)).slice(-8) };
}
function idCard(tap, card) {
  var C = card || CARD;
  var box = make("div", "idcard"), flip = add(box, "div", "flip");
  var front = add(flip, "div", "face front"), back = add(flip, "div", "face back");
  add(front, "div", "cbar");
  var inner = add(front, "div", "in"), top = add(inner, "div", "ctop");
  var logo = add(top, "img"); logo.src = "https://cdn.destiny.gg/img/dgg-icon.d1d8f07375806583e6fc.png"; logo.alt = "";
  logo.onerror = function () { logo.remove(); };
  var who = add(top, "div", "cwho"); add(who, "b", "", "DESTINY.GG"); add(who, "small", "", "Membership Card");
  if (C.tier) add(top, "span", "badge blue", C.tier);
  var mid = add(inner, "div", "cmid"), left = add(mid, "div", "cphoto");
  var photo = add(left, "img"); photo.src = C.photo; photo.alt = ""; photo.onerror = function () { photo.style.visibility = "hidden"; };
  if (C.team) add(left, "span", "badge green", C.team);
  var info = add(mid, "div", "cinfo");
  add(info, "small", "", "NAME"); add(info, "b", "cname", C.name); add(info, "small", "dim", C.since); add(info, "hr");
  C.fields.forEach(function (f) { var r = add(info, "div", "cfield"); add(r, "small", "", f[0].toUpperCase()); add(r, "span", "", f[1]); });
  if (C.bio) { var bio = add(inner, "div", "cbio"); add(bio, "small", "", "BIOGRAPHY"); add(bio, "span", "", C.bio); }
  add(back, "div", "cbar");
  var rear = add(back, "div", "in");
  add(rear, "small", "", "SIGNATURE");
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 5900 1000"); svg.setAttribute("class", "sig");
  var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", C.signature); path.setAttribute("fill", "none"); path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "34"); path.setAttribute("stroke-linecap", "round"); path.setAttribute("stroke-linejoin", "round");
  svg.appendChild(path);
  if (C.signature) rear.appendChild(svg); else add(rear, "p", "nosig", "Not signed");
  add(rear, "hr"); add(rear, "small", "", "MEMBER NO."); add(rear, "b", "cnum", C.number);
  if (tap) box.addEventListener("click", function (e) { e.stopPropagation(); box.classList.toggle("turned"); });
  else box.style.cursor = "default";
  return box;
}

// ================================================================ the iPhone app
function Phone(host, mini, mac) {
  var me = this;
  this.mini = mini; this.mac = mac; this.on = null; this.highlighted = {}; this.ignored = {}; this.history = {}; this.page = "settings";
  var sim = add(host, "div", "sim"), screen = add(sim, "div", "screen");
  this.node = sim;
  if (mac) sim.classList.add("mac");
  add(sim, "div", "island");
  this.time = add(add(screen, "div", "status-bar"), "span");

  // the picture, with the app's controls on it
  this.video = add(screen, "div", "video");
  this.picture = add(this.video, "div", "picture");
  this.latency = add(this.video, "span", "latency", "1.6s");
  var controls = add(this.video, "div", "controls");
  key(controls, "round close", "Close the stream", "x", function () { me.close(); });
  key(controls, "round listen", "Audio only", "phones", function () { me.node.classList.add("listening"); me.node.classList.remove("watching"); me.bottom(); });
  this.pauser = key(controls, "centre", "Pause", "pause", function () { me.pause(!me.node.classList.contains("paused")); });
  if (mac) {   // on the Mac the controls share a line with the window's own buttons, and come and go with them
    var bar = add(controls, "div", "titlebar"), lights = add(bar, "span", "lights");
    add(lights, "i"); add(lights, "i"); add(lights, "i");
    this.macTitle = add(bar, "b", "mtitle");
    this.video.tabIndex = 0;
    this.video.addEventListener("keydown", function (e) {   // once the picture's been clicked: arrows switch embeds, space pauses
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); me.watch(step(me.on, e.key === "ArrowRight" ? 1 : -1)); }
      else if (e.key === " ") { e.preventDefault(); me.pause(!me.node.classList.contains("paused")); }
    });
  }
  var touch = false;
  this.video.addEventListener("pointerdown", function (e) { touch = e.pointerType !== "mouse"; });
  this.video.addEventListener("click", function () {   // on a touch screen the controls show on a tap and leave after a few seconds, as in the app
    if (!touch) return;
    clearTimeout(me.hiding);
    if (me.node.classList.toggle("controlling")) me.hiding = setTimeout(function () { me.node.classList.remove("controlling"); }, 4000);
  });
  this.video.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") me.node.classList.add("controlling"); });   // with a mouse, hovering is enough
  this.video.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") me.node.classList.remove("controlling"); });
  var column = add(screen, "div", "column");
  var audio = add(column, "div", "audio");
  key(audio, "chip-round", "Stop listening", "x", function () { me.close(); });
  this.audioPauser = key(audio, "chip-round", "Pause", "pause", function () { me.pause(!me.node.classList.contains("paused")); });
  audio.appendChild(icon("wave")).classList.add("waves");
  var what = add(audio, "span", "what"); this.audioName = add(what, "b"); this.audioState = add(what, "small", "", "Audio only");
  var back = key(audio, "to-video", "", "video", function () { me.node.classList.remove("listening"); me.watch(me.on); });
  back.appendChild(document.createTextNode("Video"));

  var strip = add(column, "div", "strip");
  var pills = this.strip = add(strip, "div", "pills");
  this.pills = inOrder(function (e, i) {
    var p = key(pills, "pill", "", null, function () { me.watch(i); });
    plat(p, i); p.appendChild(document.createTextNode(e[0])); add(p, "small", "", viewers(i));
    return p;
  });
  add(strip, "span", "count", CONNECTED);
  this.pinSlot = add(strip, "span", "pinslot");
  this.mailKey = key(strip, "mailkey", "Whispers", "mailFill", function () { me.whispers(); });
  this.mailBadge = add(this.mailKey, "span", "badge");
  if (!mac) key(strip, "gear", "Settings", "gear", function () { me.settings("settings"); });   // on the Mac, Settings is in the app menu

  this.pin = add(column, "div", "pin");
  this.poll = add(column, "div", "poll pollcard");
  var box = add(column, "div", "linebox");
  this.lines = add(box, "div", "lines");
  this.below = 0;
  this.more = key(box, "more", "", null, function () {   // jump to the newest message, and stop any momentum
    var l = me.lines;
    l.style.overflowY = "hidden"; l.scrollTop = l.scrollHeight;
    requestAnimationFrame(function () { l.style.overflowY = ""; me.below = 0; me.following = true; me.showMore(); });
  });
  this.lines.addEventListener("scroll", function () {   // only scrolling back stops it following; a poll or pin coming and going doesn't
    me.following = me.lines.scrollHeight - me.lines.scrollTop - me.lines.clientHeight < 40;
    if (me.following && me.below) { me.below = 0; me.showMore(); }
  });
  new ResizeObserver(function () { if (me.following !== false) me.lines.scrollTop = me.lines.scrollHeight; }).observe(this.lines);
  this.suggest = add(column, "div", "suggest");
  var composer = add(column, "form", "composer");
  this.input = add(composer, "input"); this.input.placeholder = "Message"; this.input.maxLength = 120; this.input.autocomplete = "off";
  this.input.setAttribute("aria-label", "Message (stays on your screen)");
  this.face = key(composer, "face", "Emotes", "smile", function () { me.tray(!me.node.classList.contains("traying")); });
  this.send = add(composer, "button", "send"); this.send.type = "button"; this.send.setAttribute("aria-label", "Send"); this.send.appendChild(icon("send"));
  this.input.addEventListener("input", function () { me.typing(); });
  this.input.addEventListener("focus", function () { me.tray(false); });
  function sendNow() {
    var text = me.input.value.trim();
    if (!text) return;
    broadcast(["You", "blue", text, 0, me.on === null ? 0 : me.on]); me.input.value = ""; me.typing(); me.tray(false); me.bottom(true);
  }
  var holding = null, sentByHold = false;
  var ring = document.createElementNS("http://www.w3.org/2000/svg", "svg");   // the ring that closes while the button is held
  ring.setAttribute("viewBox", "0 0 38 38"); ring.setAttribute("class", "ring");
  ring.innerHTML = '<circle cx="19" cy="19" r="17.5" class="track"/><circle cx="19" cy="19" r="17.5" class="fill" pathLength="1"/>';
  this.send.appendChild(ring);
  function letGo() { clearTimeout(holding); me.send.classList.remove("holding"); }
  this.send.addEventListener("pointerdown", function () {   // with Hold to send on (the app's default), a second's hold sends
    if (!me.options_.hold) return;
    me.send.classList.add("holding");
    holding = setTimeout(function () { sentByHold = true; letGo(); sendNow(); }, 1000);
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { me.send.addEventListener(n, letGo); });
  this.send.addEventListener("click", function () {   // only the arrow sends, and with Hold to send on a tap does nothing
    if (sentByHold) { sentByHold = false; return; }
    if (!me.options_.hold) sendNow();
  });
  composer.addEventListener("submit", function (e) { e.preventDefault(); });   // Return never sends
  this.input.addEventListener("keydown", function (e) {   // Return never sends on iPhone; on the Mac it does
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (me.mac) sendNow();
  });
  this.drawer = add(column, "div", "tray");   // filled the first time it opens

  // sheets that slide up over the app
  this.shade = add(screen, "div", "shade");
  this.shade.addEventListener("click", function () { me.dismiss(); });
  this.sheet = add(screen, "div", "sheet");
  this.toast = add(screen, "div", "toast");

  if (mini) { Array.prototype.forEach.call(sim.querySelectorAll("button, input"), function (n) { n.tabIndex = -1; }); }
  this.options_ = { darken: true, hold: !mac, latency: false, background: true, pip: true, minimize: true, hosts: true, cushion: false, volume: true, size: 13,
                    alerts: true, skipyt: false };
  log.forEach(function (m) { me.say(m); });
  this.theme(); this.tell(); this.sync(); this.badge();
}
Phone.prototype.badge = function () {   // the unread count on the envelope
  var n = unread();
  this.mailBadge.textContent = n ? String(Math.min(n, 99)) : "";
  this.mailBadge.classList.toggle("on", n > 0);
};
// Whispers: the inbox, then a conversation, with bubbles as in Messages
Phone.prototype.whispers = function (nick) {
  var me = this;
  this.page = "whispers";
  var s = this.surface("whispers", "settings whispers", "Whispers");
  var head = add(s, "div", "head");
  if (!nick) {
    add(head, "span", "gap"); add(head, "b", "", "Whispers");
    key(head, "done", "", null, function () { me.dismiss(); }).textContent = "Done";
    var list = add(add(s, "div", "body"), "div", "group");
    function latest(c) { return c.msgs.length ? c.msgs[c.msgs.length - 1][2] : 0; }
    WHISPERS.slice().sort(function (a, b) { return latest(b) - latest(a); }).forEach(function (c) {   // newest conversation first
      var last = c.msgs[c.msgs.length - 1], row = key(list, "row wrow", "", null, function () { me.whispers(c.nick); });
      add(row, "i", "dot" + (c.unread ? " on" : ""));
      var text = add(row, "span", "wtext"), top = add(text, "span", "wtop");
      add(top, "b", "", c.nick); add(top, "small", "", ago(last[2]));
      chatText(add(text, "span", "wprev"), (last[0] ? "You: " : "") + last[1]);
    });
    this.retitle();
    return;
  }
  var c = WHISPERS.filter(function (x) { return x.nick === nick; })[0];
  if (!c) { c = { nick: nick, unread: 0, msgs: [] }; WHISPERS.unshift(c); }
  c.unread = 0;
  sims.forEach(function (p) { p.badge(); });
  key(head, "go-back", "Back", "back", function () { me.whispers(); });
  add(head, "b", "", nick); add(head, "span", "gap");
  var body = add(s, "div", "body bubbles");
  function bubble(m) { chatText(add(body, "div", "bubble " + (m[0] ? "me" : "them")), m[1]); }
  c.msgs.forEach(bubble);
  var form = add(s, "form", "composer wcomposer"), input = add(form, "input");
  input.placeholder = "Whisper " + nick; input.maxLength = 120; input.autocomplete = "off";
  var go = key(form, "wsend", "Send", "send", function () { say(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); if (me.mac) say(); });
  function say() {
    var text = input.value.trim();
    if (!text) return;
    var m = [1, text, Date.now()]; c.msgs.push(m); bubble(m); input.value = "";
    body.scrollTop = body.scrollHeight;
  }
  if (this.mini) go.tabIndex = input.tabIndex = -1;
  this.retitle();
  requestAnimationFrame(function () { body.scrollTop = body.scrollHeight; });
};

Phone.prototype.bottom = function (force) {
  var l = this.lines;
  if (force) this.following = true;
  if (this.following !== false) l.scrollTop = l.scrollHeight;
};
Phone.prototype.stick = function () { this.bottom(); };
Phone.prototype.sync = function () {   // the poll and the pin, as everyone has them
  var me = this, p = G.poll;
  this.node.classList.toggle("polling", !!(p && !p.gone && !this.pollShut) && drawPoll(this.poll, function () { me.pollShut = true; me.sync(); }));
  drawPin(this.pin, this);
  this.bottom();
};
Phone.prototype.say = function (m) {
  var me = this, near = this.following !== false;
  if (!m.combo) {
    (this.history[m[0]] = this.history[m[0]] || []).unshift({ at: new Date(), text: m[2] });
    this.history[m[0]].length = Math.min(this.history[m[0]].length, 6);
    if (this.ignored[m[0]]) return;
  }
  var line = lineFor(m);
  if (m.combo) { m.lines = m.lines || []; m.lines.push(line); }
  else {
    (m.nodes = m.nodes || []).push(line);
    if (this.highlighted[m[0]]) line.classList.add("lit");
    var nick = $(".nick", line);
    var button = make("button", nick.className, nick.textContent);
    button.type = "button"; button.style.color = nick.style.color; if (this.mini) button.tabIndex = -1;
    button.addEventListener("click", function () { me.user(m[0], m); });
    line.replaceChild(button, nick);
  }
  this.lines.appendChild(line);
  while (this.lines.children.length > 60) this.lines.removeChild(this.lines.firstChild);
  this.dim();
  if (near) this.lines.scrollTop = this.lines.scrollHeight;
  else if (!m.combo) { this.below++; this.showMore(); }   // scrolled back: count what arrives
};
Phone.prototype.showMore = function () {
  this.more.classList.toggle("on", this.below > 0);
  this.more.textContent = this.below + " new message" + (this.below === 1 ? "" : "s") + " ↓";
};
Phone.prototype.dim = function () { darken(this.lines, this.on, this.options_.darken); };
Phone.prototype.tell = function () {   // the time on the phone is the visitor's own
  this.time.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]\.?M\.?/i, "");
};
Phone.prototype.watch = function (i) {
  this.on = i;
  if (this.macTitle) this.macTitle.textContent = EMBEDS[i][0];
  var listening = this.node.classList.contains("listening");
  this.node.classList.remove("paused");
  if (!listening) this.node.classList.add("watching");
  this.pause(false);
  this.picture.textContent = "";
  var img = add(this.picture, "img"); img.src = STILLS[i]; img.alt = EMBEDS[i][0]; img.draggable = false;
  this.pills.forEach(function (p, n) { p.setAttribute("aria-pressed", n === i); });
  this.audioName.textContent = EMBEDS[i][0];
  this.reveal(); this.dim();
  this.bottom();
};
/* slide the row of embeds so the chosen one, and the one after it, can be seen */
Phone.prototype.reveal = function () {
  var pill = this.pills[this.on || 0], strip = this.strip;
  strip.scrollTo({ left: pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
};
Phone.prototype.pause = function (on) {
  this.node.classList.toggle("paused", on);
  var me = this;
  [this.pauser, this.audioPauser].forEach(function (b) {
    b.textContent = ""; b.appendChild(icon(on ? "play" : "pause")); b.setAttribute("aria-label", on ? "Play" : "Pause");
  });
  me.audioState.textContent = on ? "Paused" : "Audio only";
};
Phone.prototype.close = function () {
  this.on = null;
  this.node.classList.remove("watching", "listening", "paused", "controlling");
  this.picture.textContent = "";
  this.pills.forEach(function (p) { p.setAttribute("aria-pressed", "false"); });
  this.dim(); this.bottom();
};
Phone.prototype.insert = function (name, replaceWord) {
  var value = this.input.value;
  if (replaceWord) value = value.replace(/\S*$/, "");
  this.input.value = (value.replace(/\s+$/, "") + " " + name + " ").replace(/^\s+/, "");
  var end = this.input.value.length;   // the cursor goes after it, and the box scrolls so the newest one shows
  this.input.setSelectionRange(end, end); this.input.scrollLeft = this.input.scrollWidth;
  this.typing();
};
Phone.prototype.typing = function () {   // suggestions as you type, and the send button once there's something to send
  var me = this, word = /\S*$/.exec(this.input.value)[0].toLowerCase();
  this.node.classList.toggle("drafting", !!this.input.value.trim());
  this.suggest.textContent = "";
  if (word.length < 2) return;
  ALL.map(function (e) { return e[0]; }).filter(function (n) { return n.toLowerCase().indexOf(word) === 0 && n.toLowerCase() !== word; })
    .slice(0, 12).forEach(function (name) {
      var b = key(me.suggest, "", "", null, function () { me.insert(name, true); me.input.focus(); });
      b.appendChild(face(name)); b.appendChild(document.createTextNode(name));
    });
};
function pins() { try { return JSON.parse(localStorage.getItem("pinnedEmotes") || "[]"); } catch (e) { return []; } }
Phone.prototype.fillTray = function () {   // every emote on the site: held ones first, the rest A to Z
  var me = this, held = pins().filter(function (n) { return BY_NAME[n]; }), set = {};
  held.forEach(function (n) { set[n] = 1; });
  this.drawer.textContent = "";
  held.concat(ALL.map(function (e) { return e[0]; }).filter(function (n) { return !set[n]; })).forEach(function (name) {
    var b = key(me.drawer, "cell", name, null, null), e = BY_NAME[name], held_ = false, timer = null;
    var look = face(name); look.style.zoom = Math.min(34 / e[3], 50 / e[2]);
    b.appendChild(look);
    if (set[name]) add(b, "span", "pinmark").appendChild(icon("pin"));
    b.addEventListener("pointerdown", function () {   // hold to pin it to the top, or unpin it
      held_ = false; clearTimeout(timer);
      timer = setTimeout(function () {
        held_ = true;
        var list = pins(), i = list.indexOf(name);
        if (i >= 0) list.splice(i, 1); else list.unshift(name);
        try { localStorage.setItem("pinnedEmotes", JSON.stringify(list)); } catch (x) {}
        var at = me.drawer.scrollTop; me.fillTray(); me.drawer.scrollTop = at;
      }, 350);
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (n) { b.addEventListener(n, function () { clearTimeout(timer); }); });
    b.addEventListener("contextmenu", function (ev) { ev.preventDefault(); });
    b.addEventListener("click", function (ev) { ev.stopPropagation(); if (held_) { held_ = false; return; } me.insert(name); });
  });
};
Phone.prototype.tray = function (open) {
  var me = this;
  if (open && !this.drawer.firstChild) this.fillTray();
  this.node.classList.toggle("traying", open);
  this.face.textContent = ""; this.face.appendChild(icon(open ? "keys" : "smile"));
  setTimeout(function () { me.bottom(true); }, 300);
};
Phone.prototype.dismiss = function () {
  if (this.desk) { if (this.current) this.desk.close(this.current); return; }
  this.node.classList.remove("sheeted");
};
Phone.prototype.surface = function (kind, cls, title) {   // a sheet over the phone, or the Mac's own window for it
  if (this.desk) { this.current = kind; return this.desk.open(kind, title, cls); }
  var s = this.sheet; s.textContent = ""; s.className = "sheet " + cls; this.node.classList.add("sheeted"); return s;
};
Phone.prototype.retitle = function () {
  var w = this.desk && this.desk.wins[this.current];
  if (!w) return;
  var b = w.body.querySelector(".head b"); if (b && b.textContent) w.title.textContent = b.textContent;
};
Phone.prototype.note = function (text) {
  var t = this.toast;
  t.textContent = text; t.classList.add("on");
  clearTimeout(this.noting);
  this.noting = setTimeout(function () { t.classList.remove("on"); }, 1800);
};
// the site's user menu: who someone is, what they've just said, and what you can do about them
Phone.prototype.user = function (who, m) {
  var me = this, card = profile(who), mine = who === "You", s = this.surface("user:" + who, "usercard", who);
  add(s, "div", "grabber");
  var name = add(s, "div", "who", mine ? CARD.name : who);
  name.style.color = m[1] === "rainbow" ? "#e8a020" : "var(--" + m[1] + ")";
  if (card.tier) add(s, "div", "flairs", card.tier.replace(" Subscriber", "") + " Subscriber");
  var joined = mine ? "Joined July 17, 2024" : "Joined " + card.joined.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  add(s, "div", "facts", joined + " · Age " + (mine ? "25-34" : card.age));
  var at = (SPOKE[who] || {}).embed || 0, here = me.on === at;
  var go = key(s, "watch", "", null, function () { if (!here) { me.watch(at); me.dismiss(); } });
  add(go, "span", "dim", "Watching"); plat(go, at); add(go, "b", "", EMBEDS[at][0]);
  if (here) add(go, "small", "dim", "Same as you"); else go.appendChild(icon("next"));
  var actions = add(s, "div", "actions");
  function action(label, picture, on, fn) {
    var b = key(actions, on ? "on" : "", label, picture, fn);
    add(b, "span", "", label);
    return b;
  }
  var stalking = false;
  action("Stalk", "eye", false, function (b) { stalking = !stalking; b.classList.toggle("on", stalking); history(stalking); });
  action("Highlight", this.highlighted[who] ? "starOn" : "star", this.highlighted[who], function () {
    me.highlighted[who] = !me.highlighted[who];
    $$("[data-who]", me.lines).forEach(function (l) { if (l.getAttribute("data-who") === who) l.classList.toggle("lit", me.highlighted[who]); });
    me.user(who, m);
  });
  if (!mine) {
    action("Mention", "at", false, function () { me.input.value = who + " "; me.typing(); me.dismiss(); me.input.focus(); });
    action("Whisper", "mail", false, function () { me.dismiss(); me.whispers(who); });
    action("Ignore", "eyeOff", false, function () {
      me.ignored[who] = true;
      $$("[data-who]", me.lines).forEach(function (l) { if (l.getAttribute("data-who") === who) l.remove(); });
      me.dismiss(); me.note(who + " ignored");
    });
  }
  action("Logs", "doc", false, function () { me.note("The app opens rustlesearch here"); });
  s.appendChild(idCard(true, card));
  var said = add(s, "div", "said-before");
  function history(all) {
    said.textContent = "";
    var rows = (me.history[who] || []).slice(0, 3);
    if (all) rows = rows.concat([{ at: new Date(Date.now() - 864e5), text: "anyone else watching on the TV app" },
      { at: new Date(Date.now() - 9e7), text: "that poll was close" }]);
    rows.forEach(function (r) { var row = add(said, "div"); add(row, "small", "", clock(r.at)); chatText(add(row, "p"), r.text); });
  }
  history(false);
  this.retitle();
};
// the Mac's own small windows
Phone.prototype.about = function () {
  var s = this.surface("about", "aboutwin", "About *****");
  add(s, "b", "about-name", "*****"); add(s, "p", "dim", "Version {{VERSION}}");
  add(s, "p", "", "Unofficial fan app by murdrd. Glorp sync by StrawWaffle, github.com/StrawWaffle/glorp.");
};
Phone.prototype.mentions = function () {
  var s = this.surface("mentions", "mentions", "Mentions");
  add(s, "p", "dim", "Everything that's named you, from polecat.me's logger as Glorp reads it.");
  var box = add(s, "div", "lines mlines");
  [["nightowl", "blue", "murdrd is the mac app out yet"], ["halfdome", "leaf", "murdrd the poll on the TV is so clean"],
   ["koloss", "teal", "murdrd movie night at 9 CINEMA"]].forEach(function (m) { box.appendChild(lineFor(m)); });
};
Phone.prototype.closeTop = function () {
  var d = this.desk, best = null;
  if (!d) return;
  Object.keys(d.wins).forEach(function (k) { if (!best || +d.wins[k].el.style.zIndex > +d.wins[best].el.style.zIndex) best = k; });
  if (best) d.close(best);
};
Phone.prototype.zoom = function (z) {   // the picture, pinched or from the View menu
  this.zoomed = z === 1 ? 1 : Math.max(1, Math.min(5, (this.zoomed || 1) * z));
  this.picture.style.transform = "scale(" + this.zoomed + ")";
};

// Settings, in the app's order. The title and Done stay put while the form scrolls.
Phone.prototype.settings = function (page) {
  var me = this, set = this.options_, old = this.desk ? this.desk.body("settings") : this.sheet;
  var was = old && old.classList.contains("settings") && !old.classList.contains("whispers") && this.page === page && old.lastChild ? old.lastChild.scrollTop : 0;
  this.page = page;
  var s = this.surface("settings", "settings", "Settings");
  var head = add(s, "div", "head");
  if (page === "profile" || page === "ignored") {
    key(head, "go-back", "Back", "back", function () { me.settings("settings"); });
    add(head, "b", "", page === "profile" ? "Profile" : "Ignored"); add(head, "span", "gap");
  } else {
    add(head, "span", "gap"); add(head, "b", "", "Settings");
    key(head, "done", "", null, function () { me.dismiss(); }).textContent = "Done";
  }
  var body = add(s, "div", "body");
  function group(title) { if (title) add(body, "div", "title", title); return add(body, "div", "group"); }
  function foot(text) { add(body, "p", "foot", text); }
  function toggle(box, label, name) {
    var b = key(box, "row", "", null, function () { set[name] = !set[name]; b.setAttribute("aria-checked", set[name]); me.apply(); });
    b.setAttribute("role", "switch"); b.setAttribute("aria-checked", set[name]);
    add(b, "span", "", label); add(b, "i", "switch");
  }
  if (page === "ignored") {
    var who = Object.keys(me.ignored).filter(function (n) { return me.ignored[n]; }), box = group("");
    who.forEach(function (nick) {
      var r = add(box, "div", "row"); add(r, "span", "", nick);
      key(r, "link-button", "", null, function () { me.ignored[nick] = false; me.settings("ignored"); }).textContent = "Unignore";
    });
    if (!who.length) foot("No one. Tap a name in chat, then Ignore, to hide someone.");
  } else if (page === "profile") {
    body.appendChild(idCard(true));
    foot("Tap the card to flip it.");
    var acct = group("Account"), signed = add(acct, "div", "row");
    add(signed, "span", "", "Signed in as"); add(signed, "span", "value", CARD.name);
    var site = add(acct, "a", "row link", "View public profile");
    site.href = "https://www.destiny.gg/u/" + CARD.name; site.target = "_blank"; site.rel = "noopener";
    var edit = add(acct, "a", "row link", "Edit profile on destiny.gg");
    edit.href = "https://www.destiny.gg/profile"; edit.target = "_blank"; edit.rel = "noopener";
    var out = group(""), leave = key(out, "row danger", "", null, function () { me.note("Staying signed in here"); });
    leave.textContent = "Sign out";
  } else {
    var account = group("Account");
    var profile = key(account, "row", "", null, function () { me.settings("profile"); });
    add(profile, "span", "", "Profile");
    var shown = add(profile, "span", "value", "You"); shown.appendChild(icon("next"));
    var glorp = group("Glorp sync"), syncing = add(glorp, "div", "row");
    add(syncing, "span", "", "Syncing as"); add(syncing, "span", "value", CARD.name);
    foot("Name icons, hidden phrases and flairs, stream rules, your phone's theme and colours, and other embeds' chat, shared with Glorp, the app and userscript by StrawWaffle. Sync runs on his server, used with his permission.");
    var looks = group("Appearance"), pick = key(looks, "row", "", null, function () {
      setLook((look + 1) % LOOKS.length); picked.textContent = LOOKS[look][1]; picked.appendChild(icon("next"));
    });
    add(pick, "span", "", "Theme");
    var picked = add(pick, "span", "value", LOOKS[look][1]); picked.appendChild(icon("next"));
    foot("Themes from Glorp, by StrawWaffle. With Glorp sync on, this is Glorp's Phone and tablet look, so it changes there too.");
    var chat = group("Chat"), size = add(chat, "div", "row");
    add(size, "span", "", "Text size");
    var step = add(size, "span", "stepper");
    var number = null;
    key(step, "", "Smaller text", null, function () { set.size = Math.max(12, set.size - 1); number.textContent = set.size; me.apply(); }).textContent = "−";
    number = add(step, "b", "", String(set.size));
    key(step, "", "Larger text", null, function () { set.size = Math.min(22, set.size + 1); number.textContent = set.size; me.apply(); }).textContent = "+";
    toggle(chat, "Darken other embeds' chat", "darken");
    if (!me.mac) toggle(chat, "Hold to send", "hold");   // the Mac sends on Return
    var gone = Object.keys(me.ignored).filter(function (n) { return me.ignored[n]; });
    var ign = key(chat, "row", "", null, function () { me.settings("ignored"); });
    add(ign, "span", "", "Ignored");
    var count = add(ign, "span", "value", gone.length ? String(gone.length) : "No one"); count.appendChild(icon("next"));
    toggle(chat, "Whisper notifications", "alerts");
    foot("Whispers alert right away while the app is open or playing in the background. Otherwise iOS lets the app check every so often, so they can come late. Needs the destiny.gg sign-in.");
    var streams = group("Streams");
    [["Latency counter", "latency"], ["Keep playing in the background", "background"], ["Media controls skip YouTube", "skipyt"],
     ["Picture in Picture on leaving", "pip"], ["Minimize latency", "minimize"], ["Follow hosts", "hosts"],
     ["Extra buffer on mobile data", "cushion"], ["Auto volume in audio only", "volume"]].forEach(function (r) { if (!(me.mac && r[1] === "cushion")) toggle(streams, r[0], r[1]); });
    foot("Minimize latency is Kick only. Extra buffer plays about 20 seconds behind on mobile data to ride out dead spots. Auto volume is Kick and Twitch.");
    var about = group("About"), version = add(about, "div", "row");
    add(version, "span", "", "Version"); add(version, "span", "value", "{{VERSION}}");
    foot("Unofficial fan app by murdrd. Glorp sync by StrawWaffle, github.com/StrawWaffle/glorp.");
  }
  body.scrollTop = was;
  this.retitle();
};
Phone.prototype.apply = function () {
  this.lines.style.fontSize = this.options_.size + "px";
  this.node.classList.toggle("timing", this.options_.latency);
  this.dim(); this.bottom(true);
};
Phone.prototype.theme = function () {
  var t = LOOKS[look], st = this.node.style, keys = ["--bg", "--raised", "--tint", "--ink", "--dim", "--green", "--hi"];
  this.node.classList.toggle("light", t.length > 2 ? !!t[2] : !this.mini && light);
  keys.forEach(function (k, i) { if (t.length > 2) st.setProperty(k, t[3 + i]); else st.removeProperty(k); });
  if (this.desk) { var d = this.desk; Object.keys(d.wins).forEach(function (k) { d.paint(d.wins[k].el); }); }
};
function setLook(i) {   // with Glorp sync, one choice changes every device
  look = i;
  sims.forEach(function (p) { p.theme(); });
  tvs.forEach(function (t) { t.theme(); });
  $$(".looks button").forEach(function (b, n) { b.setAttribute("aria-pressed", n === i); });
}

// ================================================================ the Mac's desktop
function Desk(el, phone) { this.el = el; this.phone = phone; this.wins = {}; this.z = 10; this.n = 0; }
Desk.prototype.body = function (kind) { var w = this.wins[kind]; return w ? w.body : null; };
Desk.prototype.paint = function (el) {   // a window has the app's colours
  var src = this.phone.node;
  el.classList.toggle("light", src.classList.contains("light"));
  ["--bg", "--raised", "--tint", "--ink", "--dim", "--green", "--hi"].forEach(function (k) {
    var v = src.style.getPropertyValue(k); if (v) el.style.setProperty(k, v); else el.style.removeProperty(k);
  });
};
Desk.prototype.open = function (kind, title, cls) {
  var me = this, w = this.wins[kind];
  if (!w) {
    var size = { whispers: [390, 500], settings: [460, 580], about: [320, 260], mentions: [440, 400] }[kind.split(":")[0]] || [380, 600];
    var el = add(this.el, "div", "sim mwin"), bar = add(el, "div", "mwin-bar"), lights = add(bar, "span", "lights");
    var red = add(lights, "i"), yellow = add(lights, "i"), green = add(lights, "i"), t = add(bar, "span", "mwin-title", title);
    var body = add(el, "div", "mwin-body"), k = this.n++ % 6;
    el.style.width = size[0] + "px"; el.style.height = size[1] + "px";
    el.style.left = Math.max(10, this.el.offsetWidth - size[0] - 40 - k * 30) + "px"; el.style.top = 20 + k * 26 + "px";
    w = this.wins[kind] = { el: el, body: body, title: t };
    red.addEventListener("click", function () { me.close(kind); });
    yellow.addEventListener("click", function () { me.minimize(el, w.title.textContent); });
    green.addEventListener("click", function () { el.classList.toggle("zoomed"); });
    el.addEventListener("pointerdown", function () { el.style.zIndex = ++me.z; });
    drag(bar, el, this.el);
    resizer(el, this.el, 300, 220);
    this.paint(el);
  }
  w.el.style.zIndex = ++this.z;
  w.body.textContent = ""; w.body.className = "mwin-body " + cls; w.title.textContent = title;
  return w.body;
};
Desk.prototype.close = function (kind) { var w = this.wins[kind]; if (w) { w.el.remove(); delete this.wins[kind]; } };
function drag(handle, el, area, when) {   // by the title bar, kept inside the screen
  handle.addEventListener("pointerdown", function (e) {
    if (e.target.closest(".lights, button, a, input, textarea, .mresize") || (when && !when(e)) || el.classList.contains("zoomed") || el.classList.contains("full")) return;
    e.preventDefault();
    var k = area.getBoundingClientRect().width / area.offsetWidth, x = e.clientX, y = e.clientY, left = el.offsetLeft, top = el.offsetTop;
    function move(ev) {
      el.style.left = Math.max(-el.offsetWidth + 80, Math.min(area.offsetWidth - 80, left + (ev.clientX - x) / k)) + "px";
      el.style.top = Math.max(0, Math.min(area.offsetHeight - 30, top + (ev.clientY - y) / k)) + "px";
    }
    function up() { removeEventListener("pointermove", move); removeEventListener("pointerup", up); }
    addEventListener("pointermove", move); addEventListener("pointerup", up);
  });
}
function macMenus(bar, p, host) {
  var open = null, drop = null;
  function main() { host.style.zIndex = ++p.desk.z; }
  var menus = [
    ["*****", [["About *****", "", function () { p.about(); }], 0, ["Settings…", "⌘,", function () { p.settings("settings"); }], 0, ["Hide *****", "⌘H"], ["Quit *****", "⌘Q"]]],
    ["File", [["Close Window", "⌘W", function () { p.closeTop(); }]]],
    ["Edit", [["Undo", "⌘Z"], ["Redo", "⇧⌘Z"], 0, ["Cut", "⌘X"], ["Copy", "⌘C"], ["Paste", "⌘V"], ["Select All", "⌘A"]]],
    ["Format", [["Bigger Chat Text", "⌘+", function () { p.options_.size = Math.min(22, p.options_.size + 1); p.apply(); }],
                ["Smaller Chat Text", "⌘−", function () { p.options_.size = Math.max(12, p.options_.size - 1); p.apply(); }]]],
    ["View", [["Zoom In", "", function () { p.zoom(1.5); }], ["Zoom Out", "", function () { p.zoom(1 / 1.5); }], ["Actual Size", "", function () { p.zoom(1); }], 0,
              ["Enter Full Screen", "⌃⌘F", function () { p.desk.fullscreen(); }, function () { return host.classList.contains("full"); }]]],
    ["Stream", [["Next Embed", "⌥⌘→", function () { p.watch(step(p.on, 1)); }],
                ["Previous Embed", "⌥⌘←", function () { p.watch(step(p.on, -1)); }], 0,
                [p.node.classList.contains("paused") ? "Play" : "Pause", "⌥⌘P", function () { p.pause(!p.node.classList.contains("paused")); }],
                ["Audio Only", "⇧⌘A", function () { var on = p.node.classList.toggle("listening"); p.node.classList.toggle("watching", !on); p.bottom(true); },
                 function () { return p.node.classList.contains("listening"); }],
                ["Picture in Picture", "⇧⌘P"],
                ["Show Chat", "⇧⌘C", function () { p.node.classList.toggle("nochat"); }, function () { return !p.node.classList.contains("nochat"); }],
                ["Chat on Left", "", function () { p.node.classList.toggle("chatleft"); }, function () { return p.node.classList.contains("chatleft"); }], 0,
                ["Whispers", "⌥⌘W", function () { p.whispers(); }], ["Mentions", "⇧⌘M", function () { p.mentions(); }],
                ["Close Stream", "⌘⎋", function () { p.close(); }]]],
    ["Window", function () {
      var list = [["Minimize", "⌘M", function () { p.desk.minimize(host); }], ["Zoom", "", function () { p.desk.zoomMain(); }], 0, ["*****", "", function () { p.desk.restoreMain(); }]];
      Object.keys(p.desk.wins).forEach(function (k) { var w = p.desk.wins[k]; list.push([w.title.textContent, "", function () { w.el.style.zIndex = ++p.desk.z; }]); });
      return list;
    }],
    ["Help", [["***** on GitHub", "", function () { window.open("https://github.com/murdrd00/dgg-mac", "_blank", "noopener"); }]]]
  ];
  function close() { if (drop) drop.remove(); if (open) open.classList.remove("open"); drop = open = null; }
  function show(title, items) {
    close(); open = title; title.classList.add("open");
    drop = add(bar, "div", "mb-drop"); drop.style.left = title.offsetLeft + "px";
    (typeof items === "function" ? items() : items).forEach(function (it) {
      if (!it) { add(drop, "hr"); return; }
      var b = add(drop, "button"); b.type = "button";
      add(b, "span", "chk", it[3] && it[3]() ? "✓" : ""); add(b, "span", "lbl", it[0]); add(b, "span", "kb", it[1] || "");
      if (!it[2]) b.disabled = true;
      else b.addEventListener("click", function (e) { e.stopPropagation(); close(); it[2](); });
    });
  }
  menus.forEach(function (m, n) {
    var t = add(bar, "button", n ? "" : "app", m[0]); t.type = "button";
    t.addEventListener("click", function (e) { e.stopPropagation(); if (open === t) close(); else show(t, m[1]); });
    t.addEventListener("pointerenter", function () { if (open && open !== t) show(t, m[1]); });
  });
  add(bar, "i", "mb-clock");
  document.addEventListener("pointerdown", function (e) { if (drop && !bar.contains(e.target)) close(); });
}

function resizer(el, area, minW, minH) {   // a corner to drag, as on any Mac window
  var grip = add(el, "span", "mresize");
  grip.addEventListener("pointerdown", function (e) {
    e.preventDefault(); e.stopPropagation();
    var k = area.getBoundingClientRect().width / area.offsetWidth, x = e.clientX, y = e.clientY, w = el.offsetWidth, h = el.offsetHeight;
    function move(ev) {
      el.style.width = Math.max(minW, Math.min(area.offsetWidth - el.offsetLeft, w + (ev.clientX - x) / k)) + "px";
      el.style.height = Math.max(minH, Math.min(area.offsetHeight - el.offsetTop, h + (ev.clientY - y) / k)) + "px";
    }
    function up() { removeEventListener("pointermove", move); removeEventListener("pointerup", up); }
    addEventListener("pointermove", move); addEventListener("pointerup", up);
  });
}
// the dock: the app (with its running dot), Settings, windows tucked away, and the Bin
Desk.prototype.dock = function (host, p) {
  var me = this, scaled = this.el.parentNode, dock = this.dockEl = add(this.el, "div", "mb-dock");
  this.host = host;
  function item(cls, label, fn) { var b = add(dock, "button", "dk " + cls); b.type = "button"; b.title = label; if (fn) b.addEventListener("click", fn); return b; }
  var app = item("app", "*****", function () { me.restoreMain(); });
  var img = add(app, "img"); img.src = MACICON; img.alt = ""; add(app, "i", "run");
  var prefs = item("prefs", "Settings", function () { p.settings("settings"); me.genieOut(p.desk.wins.settings && p.desk.wins.settings.el, prefs); });
  prefs.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f4f6"/><stop offset="1" stop-color="#b9b9bf"/></linearGradient></defs><g transform="translate(32 32)" fill="url(#gg)"><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(0)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(30)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(60)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(90)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(120)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(150)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(180)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(210)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(240)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(270)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(300)"/><rect x="-4.5" y="-27" width="9" height="12" rx="2" transform="rotate(330)"/><circle r="19"/></g><circle cx="32" cy="32" r="11" fill="#6b6b72"/><circle cx="32" cy="32" r="6" fill="#d9d9de"/></svg>';
  add(dock, "span", "dk-sep");
  this.tray = add(dock, "span", "dk-min");
  item("bin", "Bin").innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.75)"/><stop offset="1" stop-color="rgba(255,255,255,.35)"/></linearGradient></defs><path d="M14 14h36l-3.5 44a4 4 0 0 1-4 3.6H21.5a4 4 0 0 1-4-3.6Z" fill="url(#bg2)" stroke="rgba(255,255,255,.85)" stroke-width="1.5"/><ellipse cx="32" cy="14" rx="18" ry="3.5" fill="rgba(40,40,46,.55)" stroke="rgba(255,255,255,.9)" stroke-width="1.5"/><path d="M19 19 L16.7 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M23 19 L21.4 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M27 19 L26.1 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M31 19 L30.8 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M35 19 L35.5 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M39 19 L40.3 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/><path d="M43 19 L45.0 58" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/></svg>';
  // the app window: in the middle, moved by its top, resized from its corner, with working window buttons
  var w = 1000, h = 620;
  host.style.left = (this.el.offsetWidth - w) / 2 + "px"; host.style.top = Math.max(10, (this.el.offsetHeight - 76 - h) / 2) + "px";
  host.style.width = w + "px"; host.style.height = h + "px";
  drag(host, host, this.el, function (e) {   // by its top line, whatever's showing: the video's window buttons, or Audio only's header
    var r = host.getBoundingClientRect(), k = r.width / host.offsetWidth;
    return (e.clientY - r.top) / k < 44;
  });
  resizer(host, this.el, 640, 400);
  var lights = $$(".titlebar .lights i", p.node);
  lights[0].addEventListener("click", function (e) { e.stopPropagation(); host.classList.add("closed", "closed-was"); });   // red: the window goes, the app keeps running
  lights[1].addEventListener("click", function (e) { e.stopPropagation(); me.minimize(host); });
  lights[2].addEventListener("click", function (e) { e.stopPropagation(); me.fullscreen(); });
  addEventListener("keydown", function (e) { if (e.key === "Escape" && scaled.classList.contains("fullscreen")) me.fullscreen(); });
};
// the genie: the window's bottom narrows towards the dock, then the rest pours in after it
function genie(el, target, out, done) {
  var r = el.getBoundingClientRect(), t = target.getBoundingClientRect(), k = r.height / el.offsetHeight || 1;
  var cx = ((t.left + t.width / 2) - r.left) / r.width * 100, half = t.width / 2 / r.width * 100, drop = (t.top - r.top) / k;
  function poly(tl, tr, br, bl) { return "polygon(" + tl + "% 0%, " + tr + "% 0%, " + br + "% 100%, " + bl + "% 100%)"; }
  var frames = [
    { clipPath: poly(0, 100, 100, 0), transform: "translateY(0) scaleY(1)", opacity: 1 },
    { clipPath: poly(0, 100, cx + half, cx - half), transform: "translateY(" + drop * .12 + "px) scaleY(.9)", opacity: 1, offset: .4 },
    { clipPath: poly(cx - half * 3, cx + half * 3, cx + half, cx - half), transform: "translateY(" + drop * .55 + "px) scaleY(.45)", opacity: .9, offset: .72 },
    { clipPath: poly(cx - half, cx + half, cx + half, cx - half), transform: "translateY(" + drop + "px) scaleY(.04)", opacity: .4 }
  ];
  if (out) frames = frames.reverse().map(function (f) { if (f.offset != null) f.offset = 1 - f.offset; return f; });
  el.style.transformOrigin = "50% 0";
  if (still || !el.animate) { done && done(); return; }
  var run = el.animate(frames, { duration: 520, easing: out ? "cubic-bezier(.2, .7, .3, 1)" : "cubic-bezier(.55, 0, .75, .5)" });
  run.onfinish = function () { done && done(); };
}
Desk.prototype.minimize = function (el, label) {   // pours into the dock: the app's icon, or a little picture of the window
  var me = this, target = this.dockEl.querySelector(".app");
  if (el !== this.host) {
    target = add(this.tray, "button", "dk tile"); target.type = "button"; target.title = label;
    var mini = add(target, "span", "thumb"), bar = add(mini, "span", "tbar");
    add(bar, "i"); add(bar, "i"); add(bar, "i"); add(mini, "b", "", label);
    target.addEventListener("click", function () { me.unminimize(el, target, true); });
  }
  el.classList.add("minimizing");
  genie(el, target, false, function () { el.classList.add("minimized"); el.classList.remove("minimizing"); });
};
Desk.prototype.unminimize = function (el, from, drop) {   // and back out again
  var me = this;
  from = from || this.dockEl.querySelector(".app");
  el.classList.remove("minimized"); el.style.zIndex = ++this.z; el.classList.add("minimizing");
  genie(el, from, true, function () { el.classList.remove("minimizing"); if (drop) from.remove(); });
};
Desk.prototype.genieOut = function (el, from) {   // a window opened from the dock comes out of it
  if (el && !el.classList.contains("minimized")) genie(el, from, true);
};
Desk.prototype.restoreMain = function () {
  var h = this.host;
  var wasClosed = h.classList.contains("closed");
  h.classList.remove("closed");
  if (!wasClosed) h.classList.remove("closed-was");
  if (h.classList.contains("minimized")) this.unminimize(h);
  else if (h.classList.contains("closed-was")) { h.classList.remove("closed-was"); genie(h, this.dockEl.querySelector(".app"), true); }
  h.style.zIndex = ++this.z;
};
Desk.prototype.zoomMain = function () { this.restoreMain(); this.host.classList.toggle("zoomed"); };
Desk.prototype.fullscreen = function () {   // the menu bar and dock go, the window takes the whole screen
  this.restoreMain();
  var on = this.el.parentNode.classList.toggle("fullscreen");
  this.host.classList.toggle("full", on);
};

// ================================================================ the Apple TV app
var TV_TEXT = {
  "Profile": "Your destiny.gg Membership Card, and the account. Change the Login Key or sign out from there.",
  "Show chat": "Polls still show with chat hidden.",
  "People": "Everyone who's spoken since the app opened, newest first. Each has their card: what they're watching, their Membership Card, and Highlight or Ignore.",
  "Glorp sync": "Name icons, hidden phrases and flairs, stream rules, other embeds' chat and the look, shared with Glorp, the app and userscript by StrawWaffle. Sync runs on his server, used with his permission.",
  "Theme": "The app's colours, from Glorp's themes by StrawWaffle. With Glorp sync on, picking one changes it everywhere.",
  "Darken other embeds' chat": "Dims messages from people watching another embed.",
  "Chat side": "Left or right.",
  "Chat style": "Overlay sits over the video. Pinned sits beside it.",
  "OLED black": "Pinned chat on pure black instead of dark grey, so an OLED TV switches those pixels off.",
  "Width": "Width of the chat column.",
  "Font size": "Chat text and emote size.",
  "Preview on Home": "Plays the highlighted embed, muted, behind the list.",
  "Bar auto-hide": "How long the embed bar stays up. All the way up is never.",
  "Latency counter": "Seconds behind live, top right. Auto-hide follows the embed bar.",
  "Minimize latency": "Kick only. Off runs about 15 seconds behind.",
  "Crop black bars": "With chat pinned, zooms in when a stream has black bars built in, like a 4:3 show sent as widescreen.",
  "Follow hosts": "Switches when the mods host something or Destiny goes live. Ask offers it first.",
  "About *****": "Unofficial fan app by murdrd. Version {{VERSION}}. Scan for the source.\n\nAV1 playback uses dav1d, © 2018-2019 VideoLAN and dav1d authors, BSD 2-Clause licence."
};
var TV_ROWS = [
  ["Account", [["go", "Profile"], ["glorp", "Glorp sync"]]],
  ["Chat", [["people", "People"], ["switch", "Show chat", "chat"], ["switch", "Darken other embeds' chat", "darken"], ["pick", "Chat side", "side", ["Right", "Left"]],
    ["pick", "Chat style", "style", ["Overlay", "Pinned"]], ["switch", "OLED black", "oled", "pinned"], ["look", "Theme"],
    ["slide", "Width", "width", 380, 760, 20], ["slide", "Font size", "size", 15, 34, 1]]],
  ["Embeds", [["switch", "Preview on Home", "preview"], ["slide", "Bar auto-hide", "delay", 2, 15, 1], ["pick", "Latency counter", "latency", ["On", "Auto-hide", "Off"]],
    ["switch", "Minimize latency", "minimize"], ["switch", "Crop black bars", "crop"], ["pick", "Follow hosts", "hosts", ["Automatic", "Ask", "Off"]]]],
  ["About", [["plain", "About *****", "{{VERSION}}"]]]
];

function TV(host) {
  var me = this;
  this.opts = { chat: true, darken: true, side: "Right", style: "Pinned", oled: false, width: 540, size: 21, preview: true, delay: 4,
                latency: "Auto-hide", minimize: true, crop: true, hosts: "Automatic" };
  this.on = null; this.focused = 0; this.pending = []; this.paused = false; this.lit = {}; this.gone = {};
  var set = add(host, "div", "tv-set"), wrap = add(set, "div", "tv-wrap"), glass = add(wrap, "div", "tv-glass"), view = add(glass, "div", "tv-screen");
  add(set, "div", "tv-stand");
  this.node = view; this.glass = glass;

  var stage = add(view, "div", "tv-stage");
  add(stage, "div", "tv-mesh");   // what Home's glass sits on when there's no picture behind it
  this.back = add(stage, "img", "tv-backdrop"); this.back.alt = "";
  this.fade = add(stage, "img", "tv-backdrop tv-fade"); this.fade.alt = "";

  var home = add(view, "div", "tv-home"), list = this.list = add(home, "div", "tv-panel tv-list");
  var head = add(list, "div", "tv-head");
  add(head, "b", "", "Live now"); add(head, "small", "", String(EMBEDS.length));
  var refresh = key(head, "tv-button", "Refresh", null, function () { me.refresh(); });
  refresh.appendChild(icon("refresh")); refresh.appendChild(document.createTextNode(" Refresh"));
  key(head, "tv-button round", "Settings", "gear", function () { me.settings(); });
  this.rows = inOrder(function (e, i) {
    var row = key(list, "tv-row", "", null, function () { me.watch(i); });
    var thumb = add(row, "img"); thumb.src = STILLS[i]; thumb.alt = "";
    var text = add(row, "span", "tv-text"), top = add(text, "span", "tv-top");
    plat(top, i); add(top, "b", "nm", e[0]); add(top, "em", "", viewers(i));
    add(text, "span", "tv-title nm", e[2]);
    row.addEventListener("pointerenter", function () { me.focus(i); });
    row.addEventListener("pointerleave", function () { row.classList.remove("hot"); });
    return row;
  });

  var bar = this.bar = add(view, "div", "tv-pills");
  this.hi = add(bar, "span", "tv-hi");
  this.pills = inOrder(function (e, i) {
    var pill = key(bar, "", "", null, function () { me.watch(i); });
    plat(pill, i); add(pill, "span", "nm", e[0]); add(pill, "small", "", viewers(i));
    return pill;
  });
  this.latency = add(view, "span", "tv-latency", "1.6s");
  key(view, "tv-menu", "Back to the list", null, function () { me.home(); }).textContent = "‹ Back";

  var chat = this.chat = add(view, "div", "tv-panel tv-chat");
  var conn = add(chat, "div", "tv-connected");
  add(conn, "span", "", CONNECTED + " connected"); this.pinSlot = add(conn, "span", "tv-pinslot"); this.paused_ = add(conn, "em", "tv-paused");
  this.cards = add(chat, "div", "tv-cards pollcard");
  this.pin = add(this.cards, "div", "pin"); this.poll = add(this.cards, "div", "tv-poll");
  this.lines = add(chat, "div", "tv-lines");
  this.lines.addEventListener("scroll", function () { me.scrolled(); });
  chat.addEventListener("pointerenter", function () { clearTimeout(me.resume); });
  chat.addEventListener("pointerleave", function () {   // like letting go of the remote's trackpad: chat catches up after a moment
    clearTimeout(me.resume);
    me.resume = setTimeout(function () { if (me.paused) { me.lines.scrollTop = me.lines.scrollHeight; me.scrolled(); } }, 1000);
  });
  this.float = add(view, "div", "tv-float pollcard");

  this.screen = add(view, "div", "tv-settings");
  log.forEach(function (m) { me.say(m); });
  this.layout();
  function fit() { if (glass.clientWidth) view.style.transform = "scale(" + glass.clientWidth / 960 + ")"; me.lines.scrollTop = me.lines.scrollHeight; }
  new ResizeObserver(fit).observe(glass);

  // the bar comes back when the mouse moves, like touching the remote
  var last = 0;
  glass.addEventListener("pointermove", function () { var t = Date.now(); if (t - last > 200) { last = t; me.poke(); } });
  glass.addEventListener("pointerdown", function () { me.poke(); });
  this.sync();
}
TV.prototype.say = function (m) {
  var line = lineFor(m);
  if (m.combo) { m.lines = m.lines || []; m.lines.push(line); }
  else (m.nodes = m.nodes || []).push(line);
  if (this.paused) { this.pending.push(line); this.scrolled(true); return; }
  this.add(line);
};
TV.prototype.stick = function () { if (!this.paused) this.lines.scrollTop = this.lines.scrollHeight; };
TV.prototype.add = function (line) {
  var w = line.getAttribute("data-who");
  if (w && this.lit[w]) line.classList.add("lit");
  if (w && this.gone[w]) line.style.display = "none";
  this.lines.appendChild(line);
  while (this.lines.children.length > 40) this.lines.removeChild(this.lines.firstChild);
  this.dim();
  this.lines.scrollTop = this.lines.scrollHeight;
};
TV.prototype.scrolled = function (quiet) {   // scrolled back, new lines wait so what you're reading holds still
  var l = this.lines, away = l.scrollHeight - l.scrollTop - l.clientHeight > 40;
  if (!quiet && !away && this.paused) { this.paused = false; var me = this; this.pending.splice(0).forEach(function (x) { me.add(x); }); }
  if (!quiet && away) this.paused = true;
  this.paused_.textContent = this.paused ? (this.pending.length ? "Paused · " + this.pending.length + " new" : "Paused") : "";
};
TV.prototype.dim = function () { darken(this.lines, this.node.classList.contains("playing") ? this.on : null, this.opts.darken); };
TV.prototype.focus = function (i) {   // highlight whichever row the mouse is on; nothing stays lit once it leaves
  this.focused = i;
  this.rows.forEach(function (r, n) { r.classList.toggle("hot", n === i); });
  if (!this.node.classList.contains("playing") && this.opts.preview) this.show(STILLS[i]);
};
TV.prototype.show = function (src) {   // a picture takes over from the one before without a cut
  var me = this;
  if (this.shown === src) return;
  this.shown = src;
  if (!this.back.getAttribute("src")) { this.back.src = src; return; }
  this.fade.src = src; this.fade.classList.add("in");
  clearTimeout(this.swap);
  this.swap = setTimeout(function () { me.back.src = src; me.fade.classList.remove("in"); }, still ? 0 : 320);
};
TV.prototype.moveHi = function (i, first) {   // the highlight stretches towards the new embed, then settles on it
  var hi = this.hi, to = this.pills[i], was = hi.getAttribute("data-at");
  var left = to.offsetLeft, width = to.offsetWidth;
  clearTimeout(this.snap);
  hi.setAttribute("data-at", i);
  if (first || was === null || still) { hi.style.transition = "none"; hi.style.left = left + "px"; hi.style.width = width + "px"; void hi.offsetWidth; hi.style.transition = ""; return; }
  var from = this.pills[+was], a = Math.min(from.offsetLeft, left), b = Math.max(from.offsetLeft + from.offsetWidth, left + width);
  hi.style.transition = "left .12s ease-out, width .12s ease-out"; hi.style.left = a + "px"; hi.style.width = (b - a) + "px";
  this.snap = setTimeout(function () { hi.style.transition = ""; hi.style.left = left + "px"; hi.style.width = width + "px"; }, 120);
};
TV.prototype.watch = function (i) {
  var me = this, again = this.node.classList.contains("playing") && this.on === i, from = this.on === null ? this.focused : this.on;
  this.on = i; this.focused = i;
  this.rows.forEach(function (r) { r.classList.remove("hot"); });
  this.pills.forEach(function (p, n) { p.setAttribute("aria-pressed", n === i); });
  this.moveHi(i, !this.node.classList.contains("playing"));
  if (this.node.classList.contains("playing") === false) { this.show(STILLS[from]); this.shownOn = null; }   // what was on the list stays up while it loads
  this.node.classList.add("playing", "loading");
  this.layout(); this.dim(); this.poke(true);
  clearTimeout(this.loading);
  this.loading = setTimeout(function () {   // the new embed takes a moment, as it does on the real thing
    me.show(STILLS[i]); me.shownOn = i; me.layout(); me.node.classList.remove("loading"); me.poke();   // chat makes room for a film only once it's on screen
  }, still ? 100 : again ? 1300 : 1500);
};
TV.prototype.home = function () {
  clearTimeout(this.loading); clearTimeout(this.hiding);
  this.node.classList.remove("playing", "loading", "bar-on"); this.on = null; this.shownOn = null;
  this.layout(); this.dim();
  if (this.opts.preview) this.show(STILLS[this.focused]);
};
TV.prototype.poke = function (stay) {   // the embed bar and the delay counter show, then go after a few idle seconds
  var me = this, n = this.node;
  clearTimeout(this.hiding);
  n.classList.add("bar-on");
  if (stay || this.opts.delay >= 15) return;
  this.hiding = setTimeout(function () { n.classList.remove("bar-on"); }, this.opts.delay * 1000);
};
TV.prototype.refresh = function () {   // the list reloads, and shows it
  var me = this;
  if (this.refreshing) return;
  this.refreshing = true; this.node.classList.add("refreshing");
  setTimeout(function () { me.refreshing = false; me.node.classList.remove("refreshing"); }, still ? 300 : 1400);
};
TV.prototype.layout = function () {   // chat as floating over the video, pinned beside it, or hidden
  var o = this.opts, n = this.node, playing = n.classList.contains("playing");
  var pinned = o.style === "Pinned", left = o.side === "Left", hidden = !o.chat;
  n.classList.toggle("pinned", pinned); n.classList.toggle("side-left", left); n.classList.toggle("no-chat", hidden); n.classList.toggle("oled", o.oled); n.classList.toggle("nopreview", !o.preview);
  n.classList.toggle("lat-on", o.latency === "On"); n.classList.toggle("lat-auto", o.latency === "Auto-hide");
  var cw = o.width / 2;
  n.style.setProperty("--cw", cw + "px"); n.style.setProperty("--cf", Math.round(o.size * .6 * 10) / 10 + "px");
  n.style.setProperty("--ez", (o.size * .6 / 27).toFixed(3));
  var chatOn = playing && !hidden;
  // Crop black bars: beside pinned chat a 4:3 picture loses its side bars and chat narrows to fit it exactly;
  // a wide film loses its top and bottom bars and runs the full width, with chat underneath
  var shape = playing && this.shownOn != null ? EMBEDS[this.shownOn][4] : null, crop = pinned && o.crop && chatOn && shape;
  n.classList.toggle("crop43", crop === "4:3"); n.classList.toggle("under", crop === "21:9");
  if (crop === "4:3") { cw = 960 - 720; n.style.setProperty("--cw", cw + "px"); }
  if (crop === "21:9") left = false;
  var inset = pinned ? 0 : 40;
  n.style.setProperty("--pl", (chatOn && left ? cw + inset + 24 : 40) + "px");
  n.style.setProperty("--lr", (chatOn && !left && crop !== "21:9" ? cw + inset + 16 : 40) + "px");
  var last = this.lines.scrollHeight;
  this.lines.scrollTop = last;
};
TV.prototype.people = function (s) {   // who's spoken, newest first, and the card of whoever's picked
  var me = this, left = add(s, "div", "tv-people"), panel = add(s, "div", "tv-person");
  add(left, "h2", "", "People");
  var list = add(left, "div", "tv-plist");
  function hot(r) { $$(".tv-set-row.hot", s).forEach(function (x) { x.classList.remove("hot"); }); r.classList.add("hot"); }
  Object.keys(SPOKE).sort(function (a, b) { return SPOKE[b].at - SPOKE[a].at; }).forEach(function (nick, n) {
    var p = SPOKE[nick], r = key(list, "tv-set-row tv-prow", "", null, function () { pick(nick); hot(r); });
    var top = add(r, "span", "ptop"), nm = add(top, "b", "", nick);
    if (p.colour !== "rainbow") nm.style.color = "var(--" + p.colour + ")"; else nm.className = "nick rainbow";
    add(top, "small", "", ago(p.at));
    chatText(add(r, "span", "pline"), p.said[0][1]);
    r.addEventListener("pointerenter", function () { pick(nick); hot(r); });
    if (!n) { pick(nick); hot(r); }
  });
  var back = key(left, "tv-set-row center", "", null, function () { me.settings(); });
  back.textContent = "Done";
  function pick(nick) {
    var p = SPOKE[nick], card = profile(nick);
    panel.textContent = "";
    var nm = add(panel, "div", "pname", nick); if (p.colour !== "rainbow") nm.style.color = "var(--" + p.colour + ")";
    if (card.tier) add(panel, "div", "pmeta", card.tier);
    add(panel, "div", "pmeta", "Joined " + (card.joined ? card.joined.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) : "July 17, 2024") + " · Age " + (card.age || "25-34"));
    var acts = add(panel, "div", "pacts"), here = me.on === p.embed && me.node.classList.contains("playing");
    var w = key(acts, "", "", null, function () { if (!here) { me.screen.classList.remove("on"); me.node.classList.remove("setting"); me.watch(p.embed); } });
    plat(w, p.embed); w.appendChild(document.createTextNode(here ? " Watching the same" : " Watching " + EMBEDS[p.embed][0]));
    var lit = !!me.lit[nick], ign = !!me.gone[nick];
    key(acts, "", "", null, function () { me.lit[nick] = !lit; me.mark(); pick(nick); }).textContent = lit ? "★ Highlighted" : "☆ Highlight";
    key(acts, "", "", null, function () { me.gone[nick] = !ign; me.mark(); pick(nick); }).textContent = ign ? "Unignore" : "Ignore";
    var row2 = add(panel, "div", "prow");
    row2.appendChild(idCard(false, card));
    var hist = add(row2, "div", "phist");
    if (ign) add(hist, "p", "pmeta", "Ignored, so nothing they say shows.");
    else p.said.forEach(function (x) { var d = add(hist, "div"); add(d, "small", "", new Date(x[0]).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })); chatText(add(d, "span"), x[1]); });
  }
};
TV.prototype.mark = function () {   // Highlight and Ignore, on lines already in chat
  var me = this;
  $$("[data-who]", this.lines).forEach(function (l) { var w = l.getAttribute("data-who"); l.classList.toggle("lit", !!me.lit[w]); l.style.display = me.gone[w] ? "none" : ""; });
};
TV.prototype.theme = function () {
  var t = LOOKS[look], n = this.node, keys = ["--tbg", "--traised", "--ttint", "--tink", "--tdim", "--tgreen", "--thi"];
  n.classList.toggle("themed", t.length > 2); n.classList.toggle("tlight", t.length > 2 && !!t[2]);
  keys.forEach(function (k, i) { if (t.length > 2) n.style.setProperty(k, t[3 + i]); else n.style.removeProperty(k); });
};
TV.prototype.sync = function () {
  var me = this, p = G.poll;
  drawTVPoll(this.poll);
  drawTVPoll(this.float);
  this.float.classList.toggle("on", !!(p && !p.gone));
  drawPin(this.pin, this);
  this.lines.scrollTop = this.lines.scrollHeight;
};
// Settings: what the focused row does on the left, grouped rows on the right
TV.prototype.settings = function (page) {
  var me = this, o = this.opts, s = this.screen, was = s.querySelector(".tv-set-list") ? s.querySelector(".tv-set-list").scrollTop : 0;
  s.textContent = ""; s.classList.add("on"); this.node.classList.add("setting");
  var info = add(s, "div", "tv-set-info");
  add(info, "h2", "", page === "profile" ? "Profile" : "Settings");
  var title = add(info, "b", "", ""), detail = add(info, "p", "");
  var extra = add(info, "div", "tv-set-extra");
  function tell(name) {
    title.textContent = name || ""; detail.textContent = TV_TEXT[name] || ""; extra.textContent = "";
    if (name === "About *****") { extra.appendChild(qrCode("source")); add(extra, "small", "", "github.com/murdrd00/dgg-tv"); }
  }
  if (page === "profile") {
    info.remove();
    var cardBox = add(s, "div", "tv-set-profile"), leftCol = add(cardBox, "div", "tv-pcol");
    add(leftCol, "h2", "", "Profile"); leftCol.appendChild(idCard());
    var side = add(cardBox, "div", "tv-set-buttons");
    add(side, "p", "tv-set-who", CARD.name);
    [["Turn the card over", function () { leftCol.querySelector(".idcard").classList.toggle("turned"); }], ["Change Login Key", null], ["Sign Out", null],
     ["Done", function () { me.settings(); }]].forEach(function (b) {
      var r = key(side, "tv-set-row", "", null, b[1] || function () {});
      r.textContent = b[0];
      r.addEventListener("pointerenter", function () { $$(".tv-set-row.hot", s).forEach(function (x) { x.classList.remove("hot"); }); r.classList.add("hot"); });
    });
    var edit = add(side, "div", "tv-set-edit"); edit.appendChild(qrCode("edit"));
    add(edit, "small", "", "Scan to edit your profile on destiny.gg");
    return;
  }
  if (page === "people") { info.remove(); this.people(s); return; }
  var list = add(s, "div", "tv-set-list");
  function row(box, name, fn, hint) {
    var r = key(box, "tv-set-row", "", null, fn);
    r.addEventListener("pointerenter", function () { tell(name); $$(".tv-set-row.hot", s).forEach(function (x) { x.classList.remove("hot"); }); r.classList.add("hot"); });
    return r;
  }
  TV_ROWS.forEach(function (g) {
    add(list, "div", "tv-set-title", g[0]);
    var box = add(list, "div", "tv-set-group");
    g[1].forEach(function (d) {
      var kind = d[0], name = d[1], k = d[2];
      if (kind === "switch" && d[3] === "pinned" && o.style !== "Pinned") return;
      function done() { me.layout(); me.dim(); me.poke(); }
      if (kind === "go") {
        var r = row(box, name, function () { me.settings("profile"); });
        add(r, "span", "", name); var v = add(r, "span", "value", "You"); v.appendChild(icon("next"));
      } else if (kind === "switch") {
        var sw = row(box, name, function () { o[k] = !o[k]; sw.setAttribute("aria-checked", !!o[k]); if (k === "preview" && o[k]) me.show(STILLS[me.focused]); done(); });
        sw.setAttribute("role", "switch"); sw.setAttribute("aria-checked", !!o[k]);
        add(sw, "span", "", name); add(sw, "i", "switch");
      } else if (kind === "pick") {
        var shown = null;
        var pk = row(box, name, function () {
          o[k] = d[3][(d[3].indexOf(o[k]) + 1) % d[3].length]; shown.textContent = o[k];
          if (k === "style") me.settings(); else done();
          if (k === "style") me.poke();
        });
        add(pk, "span", "", name); shown = add(pk, "span", "value", o[k]);
      } else if (kind === "slide") {
        var sl = row(box, name, function () {});
        add(sl, "span", "", name);
        var track = add(sl, "span", "track"), fill = add(track, "i");
        fill.style.width = (o[k] - d[3]) * 100 / (d[4] - d[3]) + "%";
        var num = add(sl, "span", "value");
        var show = function () { num.textContent = k === "delay" && o[k] >= 15 ? "Never" : k === "delay" ? o[k] + "s" : String(o[k]); fill.style.width = (o[k] - d[3]) * 100 / (d[4] - d[3]) + "%"; };
        show();
        sl.addEventListener("click", function (e) {
          var b = track.getBoundingClientRect(), f = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width));
          if (!b.width) return;
          o[k] = Math.round((d[3] + f * (d[4] - d[3])) / d[5]) * d[5]; show(); done();
        });
      } else if (kind === "people") {
        var pp = row(box, name, function () { me.settings("people"); });
        add(pp, "span", "", name); var pv = add(pp, "span", "value", String(Object.keys(SPOKE).length)); pv.appendChild(icon("next"));
      } else if (kind === "glorp") {
        var gs = row(box, name, function () {});
        add(gs, "span", "", name); add(gs, "span", "value", CARD.name);
      } else if (kind === "look") {
        var lk = row(box, name, function () { setLook((look + 1) % LOOKS.length); lv.textContent = LOOKS[look][1]; });
        add(lk, "span", "", name); var lv = add(lk, "span", "value", LOOKS[look][1]);
      } else {
        var pl = row(box, name, function () {});
        add(pl, "span", "", name); add(pl, "span", "value", d[2]);
      }
    });
  });
  var done = key(add(list, "div", "tv-set-group apart"), "tv-set-row center", "", null, function () { s.classList.remove("on"); me.node.classList.remove("setting"); });
  done.textContent = "Done";
  done.addEventListener("pointerenter", function () { tell("Done"); $$(".tv-set-row.hot", s).forEach(function (x) { x.classList.remove("hot"); }); done.classList.add("hot"); });
  tell("");
  list.scrollTop = was;
};

// the apps follow the site's light or dark
function setLight(on) {
  light = on;
  sims.forEach(function (p) { p.theme(); });
}

for (var seed = 0; seed < 14; seed++) { log.push(SAMPLE[seed % SAMPLE.length]); spoke(SAMPLE[seed % SAMPLE.length], Date.now() - (14 - seed) * 21000); }
log.push({ combo: "FISHIES", count: 12 });
var upNext = 14;
$$("[data-phone]").forEach(function (host) {
  var kind = host.getAttribute("data-phone"), mac = kind === "mac" || kind === "mac-mini", p = new Phone(host, kind === "mini" || kind === "mac-mini", mac);
  sims.push(p);
  if (mac) p.watch(0);
  var desk = kind === "mac" && host.closest(".mb-desk");
  if (desk) {
    p.desk = new Desk(desk, p);
    var placeOnce = function () { if (!desk.offsetWidth) return setTimeout(placeOnce, 200); p.desk.dock(host, p); };
    placeOnce();
    macMenus(desk.parentNode.querySelector(".mb-menubar"), p, host);
    host.addEventListener("pointerdown", function () { host.style.zIndex = ++p.desk.z; });
  }
});
$$("[data-tv]").forEach(function (host) { var t = new TV(host); tvs.push(t); t.theme(); });

// which device shows: on a computer the TV or the Mac beside the phone; on a phone, one at a time, the phone first
$$(".devices-row").forEach(function (row) {
  var narrow = matchMedia("(max-width: 860px)");
  function show(what) {
    row.setAttribute("data-show", what);
    $$(".device-switch button", row).forEach(function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-show") === what); });
    setTimeout(settle, 30);
  }
  $$(".device-switch button", row).forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-show")); }); });
  narrow.addEventListener("change", function () {
    if (!narrow.matches && row.getAttribute("data-show") === "phone") show("tv");
  });
  show(narrow.matches ? "phone" : "tv");
});

// the MacBook is drawn at one size and scaled to fit, like the TV; its menu bar keeps the visitor's time
$$(".mb-fit").forEach(function (fit) {
  var book = $(".macbook", fit);
  var screen = $(".mb-screen", fit), scaled = $(".mb-scaled", fit);
  function size() {
    var k = Math.min(1, fit.clientWidth / 900); book.style.transform = "translateX(-50%) scale(" + k + ")"; fit.style.height = 549 * k + "px";
    var d = screen.clientWidth / 1280;   // the desktop is a real Mac's 1280 points wide, shown at the screen's size
    if (d) { scaled.style.transform = "scale(" + d + ")"; scaled.style.height = screen.clientHeight / d + "px"; }
  }
  new ResizeObserver(size).observe(fit);
});
function clocks() {
  var t = new Date().toLocaleTimeString([], { weekday: "short", hour: "numeric", minute: "2-digit" });
  $$(".mb-clock").forEach(function (c) { c.textContent = t; });
}
clocks(); setInterval(clocks, 20000);
setLight(document.documentElement.getAttribute("data-theme") === "light");
addEventListener("themechange", function () { setLight(document.documentElement.getAttribute("data-theme") === "light"); });
tvs.forEach(function (t) { t.show(STILLS[0]); });

// a poll turns up a few seconds in, runs, ends, and is gone for good
setTimeout(function () {
  G.poll = { question: "Where are you watching?", options: ["Apple TV", "iPhone", "Mac"], totals: [5, 2, 1], mine: 0,
             length: 22000, ends: Date.now() + 22000, ended: false, gone: false };
  everyone().forEach(function (s) { s.sync(); });
}, 5000);

// one chat for every screen; a combo builds now and then
var beat = 0, growing = null, starter = null, starterAt = 0;
setInterval(function () {
  beat++;
  if (document.hidden) return;
  var p = G.poll;
  if (p && !p.gone) {
    if (!p.ended && Date.now() > p.ends) { p.ended = true; everyone().forEach(function (s) { s.sync(); }); setTimeout(function () { p.gone = true; everyone().forEach(function (s) { s.sync(); }); }, 6000); }
    else if (!p.ended && beat % 4 === 0) { p.totals[Math.random() < .64 ? 0 : Math.random() < .75 ? 1 : 2]++; everyone().forEach(function (s) { s.sync(); }); }
    ticks();
  }
  if (beat % 25 === 0) sims.forEach(function (s) { s.tell(); });
  // a combo starts as an ordinary message; when the same emote comes again that line turns into the combo
  if (beat % 60 === 20 && !starter && !growing) {
    var who = [["sidequest", "grey"], ["bluecheese", "blue"], ["porchlight", "teal"], ["halfdome", "leaf"]][(beat / 60 | 0) % 4];
    var prev = log[log.length - 1], said = prev.combo || prev[2] || "", pick = (beat / 60 | 0) % COMBOS.length;
    for (var tries = 0; tries < COMBOS.length && said.indexOf(COMBOS[pick]) >= 0; tries++) pick = (pick + 1) % COMBOS.length;
    starter = broadcast([who[0], who[1], COMBOS[pick]]); starterAt = beat + 2;
  } else if (starter && beat >= starterAt) {
    var c = { combo: starter[2], count: 2, lines: [] };
    log[log.indexOf(starter)] = c;
    (starter.nodes || []).forEach(function (node) {
      if (!node.isConnected) return;
      var line = lineFor(c); c.lines.push(line); node.replaceWith(line);
      comboSet(line, 2);
    });
    starter = null; growing = c;
    everyone().forEach(function (s) { s.stick(); });
  } else if (growing && growing.count < 24) {
    growing.count += 2;
    growing.lines.forEach(function (line) {
      if (line.isConnected) comboSet(line, growing.count);
    });
    if (growing.count >= 24) growing = null;
    everyone().forEach(function (s) { s.stick(); });
  } else if (beat % 7 === 0 && !starter) broadcast(SAMPLE[upNext++ % SAMPLE.length]);
}, 200);
// a screen that was hidden when built has no height yet, so settle it at the newest line when shown
function settle() { everyone().forEach(function (p) { p.lines.scrollTop = p.lines.scrollHeight; }); }
addEventListener("hashchange", function () { setTimeout(settle, 260); });
setTimeout(settle, 60);
