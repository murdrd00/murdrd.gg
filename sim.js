// ---------------------------------------------------------------- the DGG iPhone app, on the page
// Copies of the iPhone and Apple TV apps with one made-up chat between them. Nothing here talks to destiny.gg.
// (Only the emote pictures you haven't seen yet are fetched, from destiny.gg, when the drawer shows them.)
var SAMPLE = [["bluecheese", "blue", "watching this on my phone DankWave"], ["lurker", "blue", "wait this is native?? OOOO", 1],
  ["sidequest", "grey", "AngelThump AngelThump"], ["porchlight", "teal", "hopping between embeds is so quick"],
  ["halfdome", "leaf", "way less delay than the website", 1], ["sofaking", "blue", ">still using the website"],
  ["chatter42", "grey", "who else is on the TV app DinkDonk"], ["couchpotato", "pink", "just signed in DankWave"],
  ["livingroom", "grey", "chat fits so well FISHIES", 1], ["remotecontrol", "rainbow", "emotes even animate OOOO"],
  ["nightowl", "blue", "posting this from the app AngelThump"], ["sidequest", "grey", "best seat in the house MotherFuckinGame"],
  ["bluecheese", "blue", "audio only in the car DankWave"], ["porchlight", "teal", "CINEMA movie night"],
  ["lurker", "blue", "OMEGALUL no shot", 1], ["halfdome", "leaf", "who put this on"]];
var EMBEDS = [["Destiny", "69,420", "memein' and streamin'"], ["anythingelse", "636", "News & Politics - Something Else?"], ["dggJams", "3", "DGG Radio"]];
var CONNECTED = "69,420";
var COMBOS = ["AngelThump", "OOOO", "FISHIES", "DankWave"];
var STILLS = ["{{STILL0}}", "{{STILL1}}", "{{STILL2}}"];
var ALL = {{EMOTE_LIST}}, BY_NAME = {};   // every emote on the site: name, file, width, height
ALL.forEach(function (e) { BY_NAME[e[0]] = e; });
var CDN = "https://cdn.destiny.gg/4.68.0/emotes/";
var sims = [], tvs = [], log = [], light = false;

// an emote by name: the ones built into the page, or the rest from destiny.gg when first shown
function face(name) {
  if (Object.prototype.hasOwnProperty.call(EMOTES, name)) return emote(name);
  var e = BY_NAME[name], n = document.createElement("span");
  n.className = "emote"; n.setAttribute("data-name", name);
  n.style.cssText = "width:" + e[2] + "px;height:" + e[3] + "px;background-image:url(" + CDN + e[1] + ")";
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
    mail: line + '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7.500 8 6 8-6"/></svg>',
    doc: line + '<path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M14 3v5h5M8.500 13h7M8.500 17h7"/></svg>',
    gear: solid + '<path fill-rule="evenodd" d="m10 2h4l.5 2.600 1.600.7 2.200-1.5 2.800 2.800-1.5 2.200.7 1.6 2.700.5v4l-2.600.5-.7 1.600 1.5 2.200-2.800 2.800-2.200-1.5-1.600.7-.5 2.700h-4l-.5-2.600-1.6-.7-2.2 1.500-2.800-2.800 1.500-2.200-.7-1.600L1.500 14v-4l2.600-.5.7-1.6-1.5-2.2 2.8-2.8 2.2 1.500 1.6-.7ZM12 8.500a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7Z"/></svg>',
    smile: solid + '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.500 8a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3Zm7 0a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3ZM7 14h10c-.8 2.400-2.700 3.700-5 3.700S7.800 16.400 7 14Z"/></svg>',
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
    rotate: line + '<rect x="7" y="3" width="10" height="18" rx="2.500" transform="rotate(-35 12 12)"/><path d="M3 8a10 10 0 0 1 5-5M21 16a10 10 0 0 1-5 5"/></svg>'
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

function lineFor(m) {
  var line;
  if (m.combo) {
    line = make("div", "line combo-line"); line.appendChild(face(m.combo)); add(line, "span", "n", "x" + m.count);
    return line;
  }
  line = make("div", "line"); line.setAttribute("data-who", m[0]);
  if (m[3]) line.appendChild(document.createTextNode("🌊 "));
  var nick = add(line, "span", "nick" + (m[1] === "rainbow" ? " rainbow" : ""), m[0]);
  if (m[1] !== "rainbow") nick.style.color = "var(--" + m[1] + ")";
  line.appendChild(document.createTextNode(": "));
  chatText(add(line, "span", m[2].charAt(0) === ">" ? "quote" : "said"), m[2]);
  return line;
}
// something said: every screen on the page gets it, since they're all the same chat
function broadcast(m) {
  var entry = m.combo ? { combo: m.combo, count: m.count } : m;
  log.push(entry); if (log.length > 20) log.shift();
  sims.concat(tvs).forEach(function (screen) { screen.say(entry); });
  return entry;
}

function Phone(host, mini) {
  var me = this;
  this.mini = mini; this.on = null; this.highlighted = {}; this.ignored = {}; this.history = {};
  var sim = add(host, "div", "sim"), screen = add(sim, "div", "screen");
  this.node = sim;
  add(sim, "div", "island");   // part of the handset, so it turns with it
  this.time = add(add(screen, "div", "status-bar"), "span");

  // the picture, with the app's controls on it
  this.video = add(screen, "div", "video");
  this.picture = add(this.video, "div", "picture");
  this.latency = add(this.video, "span", "latency", "1.6s");
  var controls = add(this.video, "div", "controls");
  key(controls, "round close", "Close the stream", "x", function () { me.close(); });
  key(controls, "round listen", "Audio only", "phones", function () { me.node.classList.add("listening"); me.node.classList.remove("watching", "sideways"); me.bottom(); });
  this.pauser = key(controls, "centre", "Pause", "pause", function () { me.pause(!me.node.classList.contains("paused")); });
  this.video.addEventListener("click", function () {   // controls show on a tap and leave after a few seconds, as in the app
    clearTimeout(me.hiding);
    if (me.node.classList.toggle("controlling")) me.hiding = setTimeout(function () { me.node.classList.remove("controlling"); }, 4000);
  });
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
  this.pills = EMBEDS.map(function (e, i) {
    var p = key(pills, "pill", "", null, function () { me.watch(i); });
    add(p, "span", "kick"); p.appendChild(document.createTextNode(e[0])); add(p, "small", "", e[1]);
    return p;
  });
  add(strip, "span", "count", CONNECTED);
  key(strip, "gear", "Settings", "gear", function () { me.settings(); });

  // a poll, running
  this.poll = add(column, "div", "poll");
  var question = add(this.poll, "div", "question", "Where are you watching?");
  key(question, "shut", "Close the poll", "x", function () { me.node.classList.remove("polling"); me.bottom(); });
  var meta = add(this.poll, "div", "meta"); add(meta, "span", "", "Poll started by Bot"); this.votes = add(meta, "span");
  var poll = this.poll;
  this.options = [["Apple TV", 64], ["iPhone", 27], ["The website", 9]].map(function (o, i) {
    var row = add(poll, "div", "option"), top = add(row, "div");
    add(top, "span", "", (i + 1) + "  " + o[0]);
    return { share: o[1], text: add(top, "em"), bar: add(row, "i") };
  });
  this.timer = add(this.poll, "div", "timer");
  this.count(87);

  this.lines = add(column, "div", "lines");
  this.suggest = add(column, "div", "suggest");
  var composer = add(column, "form", "composer");
  this.input = add(composer, "input"); this.input.placeholder = "Message"; this.input.maxLength = 120; this.input.autocomplete = "off";
  this.input.setAttribute("aria-label", "Message (stays on your screen)");
  this.face = key(composer, "face", "Emotes", "smile", function () { me.tray(!me.node.classList.contains("traying")); });
  this.send = add(composer, "button", "send"); this.send.type = "submit"; this.send.setAttribute("aria-label", "Send"); this.send.appendChild(icon("send"));
  this.input.addEventListener("input", function () { me.typing(); });
  this.input.addEventListener("focus", function () { me.tray(false); });
  composer.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = me.input.value.trim();
    if (!text) return;
    broadcast(["you", "blue", text]); me.input.value = ""; me.typing(); me.tray(false); me.bottom(true);
  });
  this.drawer = add(column, "div", "tray");   // filled the first time it opens

  // sheets that slide up over the app
  this.shade = add(screen, "div", "shade");
  this.shade.addEventListener("click", function () { me.dismiss(); });
  this.sheet = add(screen, "div", "sheet");
  this.toast = add(screen, "div", "toast");

  if (mini) { Array.prototype.forEach.call(sim.querySelectorAll("button, input"), function (n) { n.tabIndex = -1; }); }
  else this.node.classList.add("polling");
  this.options_ = { darken: true, hold: false, latency: false, background: true, pip: true, minimize: true, hosts: true, cushion: false, volume: true, size: 13 };
  log.forEach(function (m) { me.say(m); });
  this.theme(); this.tell();
}

Phone.prototype.bottom = function (force) {
  var l = this.lines;
  if (force || l.scrollHeight - l.scrollTop - l.clientHeight < 120) l.scrollTop = l.scrollHeight;
};
Phone.prototype.say = function (m) {
  var me = this, near = this.lines.scrollHeight - this.lines.scrollTop - this.lines.clientHeight < 60;
  if (!m.combo) {
    (this.history[m[0]] = this.history[m[0]] || []).unshift({ at: new Date(), text: m[2] });
    this.history[m[0]].length = Math.min(this.history[m[0]].length, 6);
    if (this.ignored[m[0]]) return;
  }
  var line = lineFor(m);
  if (m.combo) { m.lines = m.lines || []; m.lines.push(line); }
  else {
    if (this.highlighted[m[0]]) line.classList.add("lit");
    var nick = $(".nick", line);
    var button = make("button", nick.className, nick.textContent);
    button.type = "button"; button.style.color = nick.style.color; if (this.mini) button.tabIndex = -1;
    button.addEventListener("click", function () { me.user(m[0], m); });
    line.replaceChild(button, nick);
  }
  this.lines.appendChild(line);
  while (this.lines.children.length > 60) this.lines.removeChild(this.lines.firstChild);
  if (near) this.lines.scrollTop = this.lines.scrollHeight;
};
Phone.prototype.tell = function () {   // the time on the phone is the visitor's own
  this.time.textContent = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]\.?M\.?/i, "");
};
Phone.prototype.count = function (votes) {
  this.votes.textContent = votes + " votes";
  this.options.forEach(function (o) {
    o.text.textContent = o.share + "% (" + Math.round(votes * o.share / 100) + " votes)";
    o.bar.style.setProperty("--share", o.share + "%");
  });
};
Phone.prototype.watch = function (i) {
  this.on = i;
  var listening = this.node.classList.contains("listening");
  this.node.classList.remove("paused");
  if (!listening) this.node.classList.add("watching");
  this.pause(false);
  this.picture.textContent = "";
  var img = add(this.picture, "img"); img.src = STILLS[i]; img.alt = EMBEDS[i][0]; img.draggable = false;
  this.pills.forEach(function (p, n) { p.setAttribute("aria-pressed", n === i); });
  this.audioName.textContent = EMBEDS[i][0];
  this.reveal();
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
  this.bottom();
};
Phone.prototype.insert = function (name, replaceWord) {
  var value = this.input.value;
  if (replaceWord) value = value.replace(/\S*$/, "");
  this.input.value = (value.replace(/\s+$/, "") + " " + name + " ").replace(/^\s+/, "");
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
Phone.prototype.tray = function (open) {
  var me = this;
  if (open && !this.drawer.firstChild) ALL.forEach(function (e) {
    key(me.drawer, "", e[0], null, function () { me.insert(e[0]); }).appendChild(face(e[0]));
  });
  this.node.classList.toggle("traying", open);
  this.face.textContent = ""; this.face.appendChild(icon(open ? "keys" : "smile"));
  this.bottom(true);
};
Phone.prototype.dismiss = function () { this.node.classList.remove("sheeted"); };
Phone.prototype.note = function (text) {
  var t = this.toast;
  t.textContent = text; t.classList.add("on");
  clearTimeout(this.noting);
  this.noting = setTimeout(function () { t.classList.remove("on"); }, 1800);
};
// the site's user menu: who someone is, what they've just said, and what you can do about them
Phone.prototype.user = function (who, m) {
  var me = this, s = this.sheet;
  s.textContent = ""; s.className = "sheet usercard";
  add(s, "div", "grabber");
  var name = add(s, "div", "who", who);
  name.style.color = m[1] === "rainbow" ? "#e8a020" : "var(--" + m[1] + ")";
  if (m[3]) add(s, "div", "flair", "Subscriber");
  var actions = add(s, "div", "actions");
  function action(label, picture, on, fn) {
    var b = key(actions, on ? "on" : "", label, picture, fn);
    add(b, "span", "", label);
    return b;
  }
  var stalking = false;
  action("Stalk", "eye", false, function (b) {
    stalking = !stalking; b.classList.toggle("on", stalking); history(stalking);
  });
  action("Highlight", this.highlighted[who] ? "starOn" : "star", this.highlighted[who], function () {
    me.highlighted[who] = !me.highlighted[who];
    $$("[data-who]", me.lines).forEach(function (l) { if (l.getAttribute("data-who") === who) l.classList.toggle("lit", me.highlighted[who]); });
    me.user(who, m);
  });
  action("Whisper", "mail", false, function () { me.note("Sign in to whisper"); }).classList.add("off");
  action("Ignore", "eyeOff", false, function () {
    me.ignored[who] = true;
    $$("[data-who]", me.lines).forEach(function (l) { if (l.getAttribute("data-who") === who) l.remove(); });
    me.dismiss(); me.note(who + " ignored");
  });
  action("Logs", "doc", false, function () { me.note("The app opens rustlesearch here"); });
  var said = add(s, "div", "said-before");
  function history(all) {
    said.textContent = "";
    var rows = (me.history[who] || []).slice(0, 2);
    if (all) rows = rows.concat([{ at: new Date(Date.now() - 864e5), text: "anyone else watching on the TV app" },
      { at: new Date(Date.now() - 9e7), text: "that poll was close" }]);
    rows.forEach(function (r) { var row = add(said, "div"); add(row, "small", "", clock(r.at)); chatText(add(row, "p"), r.text); });
  }
  history(false);
  this.node.classList.add("sheeted");
};
Phone.prototype.settings = function () {
  var me = this, s = this.sheet, set = this.options_, was = s.className === "sheet settings" ? s.scrollTop : 0;
  s.textContent = ""; s.className = "sheet settings";
  var head = add(s, "div", "head");
  add(head, "b", "", "Settings");
  key(head, "done", "", null, function () { me.dismiss(); }).textContent = "Done";
  function group(title) { if (title) add(s, "div", "title", title); return add(s, "div", "group"); }
  function foot(text) { add(s, "p", "foot", text); }
  function toggle(box, label, name) {
    var b = key(box, "row", "", null, function () { set[name] = !set[name]; me.apply(); me.settings(); });
    b.setAttribute("role", "switch"); b.setAttribute("aria-checked", set[name]);
    add(b, "span", "", label); add(b, "i", "switch");
  }
  var account = group("Account");
  add(account, "div", "row dim", "Login Key");
  add(account, "div", "row dim", "Sign in");
  key(account, "row link", "", null, function () { me.note("The app opens destiny.gg here"); }).textContent = "Get a Login Key";
  foot("From destiny.gg, under Profile then Developer. Kept in the Keychain.");
  var chat = group("Chat"), size = add(chat, "div", "row");
  add(size, "span", "", "Text size");
  var step = add(size, "span", "stepper");
  key(step, "", "Smaller text", null, function () { set.size = Math.max(12, set.size - 1); me.apply(); me.settings(); }).textContent = "−";
  add(step, "b", "", String(set.size));
  key(step, "", "Larger text", null, function () { set.size = Math.min(22, set.size + 1); me.apply(); me.settings(); }).textContent = "+";
  toggle(chat, "Darken other embeds' chat", "darken");
  toggle(chat, "Hold to send", "hold");
  var streams = group("Streams");
  [["Latency counter", "latency"], ["Keep playing in the background", "background"], ["Picture in Picture on leaving", "pip"],
   ["Minimize latency", "minimize"], ["Follow hosts", "hosts"], ["Extra buffer on mobile data", "cushion"],
   ["Auto volume in audio only", "volume"]].forEach(function (r) { toggle(streams, r[0], r[1]); });
  foot("Minimize latency is Kick only. Extra buffer plays about 20 seconds behind on mobile data to ride out dead spots. Auto volume is Kick and Twitch.");
  var about = group("About"), version = add(about, "div", "row");
  add(version, "span", "", "Version"); add(version, "span", "value", "{{VERSION}}");
  s.scrollTop = was;
  this.node.classList.add("sheeted");
};
Phone.prototype.apply = function () {
  this.lines.style.fontSize = this.options_.size + "px";
  this.node.classList.toggle("timing", this.options_.latency);
  this.bottom(true);
};
Phone.prototype.theme = function () { this.node.classList.toggle("light", !this.mini && light); };

function TV(host) {
  var me = this;
  var wrap = add(host, "div", "tv-wrap"), view = add(wrap, "div", "tv-screen");
  this.node = wrap; this.on = null;
  this.back = add(view, "img", "tv-backdrop"); this.back.src = STILLS[0]; this.back.alt = "";
  var home = add(view, "div", "tv-home"), list = add(home, "div", "tv-panel tv-list");
  var head = add(list, "div", "tv-head");
  add(head, "b", "", "Live now"); add(head, "small", "", String(EMBEDS.length));
  add(head, "span", "tv-button", "↻ Refresh");
  add(head, "span", "tv-button round").appendChild(icon("gear"));
  this.rows = EMBEDS.map(function (e, i) {
    var row = key(list, "tv-row", "", null, function () { me.watch(i); });
    var thumb = add(row, "img"); thumb.src = STILLS[i]; thumb.alt = "";
    var text = add(row, "span", "tv-text"), top = add(text, "span", "tv-top");
    add(top, "span", "kick"); add(top, "b", "", e[0]); add(top, "em", "", e[1]);
    add(text, "span", "tv-title", e[2]);
    row.addEventListener("mouseenter", function () { me.focus(i); });
    return row;
  });
  this.focus(0);
  var bar = add(view, "div", "tv-pills");
  this.pills = EMBEDS.map(function (e, i) {
    var pill = key(bar, "", "", null, function () { me.watch(i); });
    add(pill, "span", "kick"); pill.appendChild(document.createTextNode(e[0] + " ")); add(pill, "small", "", e[1]);
    return pill;
  });
  add(view, "span", "tv-latency", "1.6s");
  key(view, "tv-menu", "Back to the list", null, function () { me.home(); }).textContent = "‹ Back";
  var chat = add(view, "div", "tv-panel tv-chat");
  add(chat, "div", "tv-connected", CONNECTED + " connected");
  this.lines = add(chat, "div", "tv-lines");
  log.forEach(function (m) { me.say(m); });
  function fit() { if (wrap.clientWidth) view.style.transform = "scale(" + wrap.clientWidth / 960 + ")"; me.lines.scrollTop = me.lines.scrollHeight; }
  new ResizeObserver(fit).observe(wrap);
}
TV.prototype.say = function (m) {
  var line = lineFor(m);
  if (m.combo) { m.lines = m.lines || []; m.lines.push(line); }
  this.lines.appendChild(line);
  while (this.lines.children.length > 30) this.lines.removeChild(this.lines.firstChild);
  this.lines.scrollTop = this.lines.scrollHeight;
};
TV.prototype.focus = function (i) { this.rows.forEach(function (r, n) { r.classList.toggle("focused", n === i); }); };
TV.prototype.watch = function (i) {
  this.on = i; this.back.src = STILLS[i]; this.node.classList.add("playing"); this.focus(i);
  this.pills.forEach(function (p, n) { p.setAttribute("aria-pressed", n === i); });
};
TV.prototype.home = function () { this.node.classList.remove("playing"); };

// the phone follows the site's light or dark
function setLight(on) {
  light = on;
  sims.forEach(function (p) { p.theme(); });
}

for (var seed = 0; seed < 14; seed++) log.push(SAMPLE[seed % SAMPLE.length]);
log.push({ combo: "AngelThump", count: 12 });
var upNext = 14;
$$("[data-phone]").forEach(function (host) {
  var mini = host.getAttribute("data-phone") === "mini";
  var p = new Phone(host, mini);
  sims.push(p);
  if (mini) return;
  var demo = host.closest(".demo");
  $$(".turn", demo).forEach(function (b) {
    b.appendChild(icon("rotate"));
    b.addEventListener("click", function () {
      var node = p.node, page = host.closest(".devices-row");
      node.classList.add("turning");   // the picture ducks out while the handset turns
      setTimeout(function () {
        var on = node.classList.toggle("sideways");
        if (page) page.classList.toggle("turned", on);
        if (on) { p.dismiss(); if (p.on === null) p.watch(0); }
      }, 160);
      setTimeout(function () { node.classList.remove("turning"); p.reveal(); p.bottom(true); }, 620);
    });
  });
});
$$("[data-tv]").forEach(function (host) { tvs.push(new TV(host)); });
setLight(document.documentElement.getAttribute("data-theme") === "light");
addEventListener("themechange", function () { setLight(document.documentElement.getAttribute("data-theme") === "light"); });

// one chat for every screen; a combo builds now and then
var beat = 0, growing = null;
setInterval(function () {
  beat++;
  if (document.hidden) return;
  sims.forEach(function (p) { p.timer.style.setProperty("--share", 100 - (beat % 100) + "%"); if (beat % 25 === 0) p.tell(); });
  if (beat % 60 === 20) growing = broadcast({ combo: COMBOS[(beat / 60 | 0) % COMBOS.length], count: 2 });
  else if (growing && growing === log[log.length - 1] && growing.count < 24) {
    growing.count += 2;
    (growing.lines || []).forEach(function (line) {
      if (!line.isConnected) return;
      var n = $(".n", line);
      n.textContent = "x" + growing.count;
      if (!still) n.animate([{ transform: "scale(1.3)" }, { transform: "scale(1)" }], { duration: 140 });
    });
  } else if (beat % 7 === 0) broadcast(SAMPLE[upNext++ % SAMPLE.length]);
}, 200);
// a screen that was hidden when built has no height yet, so settle it at the newest line when shown
function settle() { sims.concat(tvs).forEach(function (p) { p.lines.scrollTop = p.lines.scrollHeight; }); }
addEventListener("hashchange", function () { setTimeout(settle, 260); });
setTimeout(settle, 60);

