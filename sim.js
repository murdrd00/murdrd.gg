// ---------------------------------------------------------------- the DGG iPhone app, on the page
// An animated tour of the app's features, with made-up chat. Nothing here talks to destiny.gg.
var SAMPLE = [["bluecheese", "blue", "watching this on my phone DankWave"], ["lurker", "blue", "wait this is native?? OOOO", 1],
  ["sidequest", "grey", "AngelThump AngelThump"], ["porchlight", "teal", "swiping between embeds feels so good"],
  ["halfdome", "leaf", "way less delay than the website", 1], ["sofaking", "blue", ">still using the website"],
  ["chatter42", "grey", "nightowl are you on the app yet DinkDonk", 0, 1], ["couchpotato", "pink", "just signed in DankWave"],
  ["livingroom", "grey", "chat fits so well FISHIES", 1], ["remotecontrol", "rainbow", "emotes even animate OOOO"],
  ["nightowl", "blue", "posting this from the app AngelThump"], ["sidequest", "grey", "best seat in the house MotherFuckinGame"],
  ["bluecheese", "blue", "audio only in the car DankWave"], ["porchlight", "teal", "CINEMA movie night"],
  ["lurker", "blue", "OMEGALUL no shot", 1], ["halfdome", "leaf", "who put this on"]];
var EMBEDS = [["Destiny", "69,400"], ["anythingelse", "636"], ["dggJams", "3"]];
var STILL = "{{STILL}}";
var sims = [], light = false;

function make(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; }
function put_in(parent, tag, cls, text) { var n = make(tag, cls, text); parent.appendChild(n); return n; }
function chatText(into, text) {   // chat text, with emote names turned into the real emotes, as the site does
  text.split(/(\s+)/).forEach(function (part) {
    if (!part) return;
    if (Object.prototype.hasOwnProperty.call(EMOTES, part)) into.appendChild(emote(part));
    else into.appendChild(document.createTextNode(part));
  });
}

function Phone(host, mini) {
  this.mini = mini; this.next = 0; this.scene = 0; this.step = 0;
  var sim = put_in(host, "div", "sim"), screen = put_in(sim, "div", "screen");
  this.node = sim;
  put_in(screen, "div", "island");
  put_in(screen, "div", "status-bar", "9:41");
  this.video = put_in(screen, "div", "video");
  var column = put_in(screen, "div", "column");
  this.audio = put_in(column, "div", "audio");
  put_in(this.audio, "span", "round", "✕");
  var what = put_in(this.audio, "span", "what"); put_in(what, "b", "", "Destiny"); put_in(what, "small", "", "Audio only");
  var bars = put_in(this.audio, "span", "bars"); for (var b = 0; b < 5; b++) put_in(bars, "i");
  put_in(this.audio, "span", "round wide", "▶ Video");
  var strip = put_in(column, "div", "strip");
  var pills = put_in(strip, "div", "pills");
  this.pills = EMBEDS.map(function (e) {
    var p = put_in(pills, "span", "pill");
    put_in(p, "span", "kick"); p.appendChild(document.createTextNode(e[0])); put_in(p, "small", "", e[1]);
    return p;
  });
  put_in(strip, "span", "count", "1,739");
  put_in(strip, "span", "gear", "⚙");
  this.poll = put_in(column, "div", "poll");
  put_in(this.poll, "div", "question", "Where are you watching?");
  var meta = put_in(this.poll, "div", "meta"); put_in(meta, "span", "", "Poll started by Bot"); this.votes = put_in(meta, "span", "", "0 votes");
  var poll = this.poll;
  this.options = [["Apple TV", 64], ["iPhone", 27], ["The website", 9]].map(function (o, i) {
    var row = put_in(poll, "div", "option"), top = put_in(row, "div");
    put_in(top, "span", "", (i + 1) + "  " + o[0]);
    return { share: o[1], text: put_in(top, "em"), bar: put_in(row, "i") };
  });
  this.timer = put_in(this.poll, "div", "timer");
  this.lines = put_in(column, "div", "lines");
  this.suggest = put_in(column, "div", "suggest");
  var composer = put_in(column, "div", "composer");
  this.input = put_in(composer, "span", "field", "Message");
  put_in(composer, "span", "face", "☺");
  put_in(composer, "span", "send", "↑");
  this.card = put_in(screen, "div", "usercard");
  put_in(this.card, "div", "who", "sofaking");
  var actions = put_in(this.card, "div", "actions");
  ["Stalk", "Highlight", "Whisper", "Ignore", "Logs"].forEach(function (a) { put_in(actions, "span", "", a); });
  put_in(this.card, "p", "", ">still using the website");
  put_in(this.card, "p", "", "wait this is native??");
  for (var i = 0; i < 14; i++) this.say(SAMPLE[this.next++ % SAMPLE.length]);
  this.say({ combo: "AngelThump", count: 12 });
  this.theme();
}
Phone.prototype.say = function (m) {
  var line;
  if (m.combo) {
    line = make("div", "line combo-line"); line.appendChild(emote(m.combo)); put_in(line, "span", "n", "x" + m.count);
  } else {
    line = make("div", "line" + (m[4] ? " mention" : ""));
    if (m[3]) line.appendChild(document.createTextNode("🌊 "));
    var nick = put_in(line, "span", "nick" + (m[1] === "rainbow" ? " rainbow" : ""), m[0]);
    if (m[1] !== "rainbow") nick.style.color = "var(--" + m[1] + ")";
    line.appendChild(document.createTextNode(": "));
    chatText(put_in(line, "span", m[2].charAt(0) === ">" ? "quote" : "said"), m[2]);
  }
  this.lines.appendChild(line);
  while (this.lines.children.length > 30) this.lines.removeChild(this.lines.firstChild);
  this.lines.scrollTop = this.lines.scrollHeight;
  return line;
};
Phone.prototype.picture = function (i, slide) {   // what's playing: 0 the stream, 1 another embed, 2 the radio
  var v = this.video;
  v.textContent = "";
  var face = put_in(v, "div", "frame frame" + i);
  if (i === 0) { var img = put_in(face, "img"); img.src = STILL; img.alt = ""; }
  else put_in(face, "span", "", i === 1 ? "anythingelse" : "♪ DGG Radio");
  this.pills.forEach(function (p, n) { p.classList.toggle("on", n === i); });
  if (slide && !still) face.animate([{ transform: "translateX(100%)" }, { transform: "translateX(0)" }], { duration: 280, easing: "ease-out" });
};
Phone.prototype.theme = function (flip) {
  this.node.classList.toggle("light", !this.mini && (flip ? !light : light));
};
Phone.prototype.clear = function () {   // back to the home screen, ready for the next feature
  this.node.classList.remove("watching", "sideways", "listening", "polling", "carding");
  this.video.textContent = "";
  this.pills.forEach(function (p) { p.classList.remove("on"); });
  this.input.textContent = "Message"; this.input.classList.remove("typed");
  this.suggest.textContent = "";
  $$(".picked", this.lines).forEach(function (l) { l.classList.remove("picked"); });
  this.theme();
  this.lines.scrollTop = this.lines.scrollHeight;
};

// Each feature: its button, how long it lasts (in fifths of a second), what happens at the start and along the way.
var TYPED = "hello chat DankW";
var TOUR = [
  { name: "Chat", for: 28 },
  { name: "Watch", for: 25, start: function (p) { p.node.classList.add("watching"); p.picture(0, true); } },
  { name: "Swipe", for: 30, start: function (p) { p.node.classList.add("watching"); p.picture(0); },
    step: function (p, t) { if (t && t % 8 === 0) p.picture((t / 8) % 3, true); } },
  { name: "Combos", for: 34, quiet: true,
    start: function (p) { p.growing = p.say({ combo: "OOOO", count: 2 }); },
    step: function (p, t) {
      if (t > 30) return;
      var n = $(".n", p.growing); n.textContent = "x" + (2 + Math.round(t * 1.2));
      if (!still) n.animate([{ transform: "scale(1.35)" }, { transform: "scale(1)" }], { duration: 150 });
    } },
  { name: "Polls", for: 32, start: function (p) { p.node.classList.add("watching", "polling"); p.picture(0); },
    step: function (p, t) {
      var k = Math.min(1, t / 22), votes = Math.round(100 * k);
      p.votes.textContent = votes + " votes";
      p.options.forEach(function (o) {
        var share = Math.round(o.share * Math.min(1, k * 1.15));
        o.text.textContent = share + "% (" + Math.round(votes * o.share / 100) + " votes)";
        o.bar.style.setProperty("--share", share + "%");
      });
      p.timer.style.setProperty("--share", Math.max(0, 100 - t * 3) + "%");
    } },
  { name: "Tap a name", for: 28, quiet: true,
    start: function (p) { p.picked = p.say(SAMPLE[5]); },
    step: function (p, t) { if (t === 5) p.picked.classList.add("picked"); if (t === 9) p.node.classList.add("carding"); } },
  { name: "Post", for: 34, quiet: true,
    step: function (p, t) {
      if (t > 0 && t <= TYPED.length) { p.input.textContent = TYPED.slice(0, t); p.input.classList.add("typed"); }
      if (t === TYPED.length) chatText(put_in(p.suggest, "span"), "DankWave DankWave");
      if (t === TYPED.length + 5) { p.input.textContent = "hello chat DankWave"; p.suggest.textContent = ""; }
      if (t === TYPED.length + 10) { p.say(["you", "blue", "hello chat DankWave"]); p.input.textContent = "Message"; p.input.classList.remove("typed"); }
    } },
  { name: "Sideways", for: 32, start: function (p) { p.node.classList.add("watching", "sideways"); p.picture(0); } },
  { name: "Audio only", for: 28, start: function (p) { p.node.classList.add("listening"); p.pills[0].classList.add("on"); } },
  { name: "Light and dark", for: 30, step: function (p, t) { if (t === 6) p.theme(true); if (t === 20) p.theme(); } }
];
Phone.prototype.show = function (i) {
  this.scene = i; this.step = 0; this.clear();
  var s = TOUR[i];
  if (s.start) s.start(this);
  if (s.step) s.step(this, 0);
  this.lines.scrollTop = this.lines.scrollHeight;
  if (this.buttons) this.buttons.forEach(function (b, n) { b.setAttribute("aria-pressed", n === i); });
};
Phone.prototype.tick = function () {
  var s = TOUR[this.scene];
  this.step++;
  if (s.step) s.step(this, this.step);
  if (!s.quiet && this.step % 7 === 0) this.say(SAMPLE[this.next++ % SAMPLE.length]);
  if (!this.mini && !still && this.step >= s.for) this.show((this.scene + 1) % TOUR.length);
};

$$("[data-phone]").forEach(function (host) {
  var mini = host.getAttribute("data-phone") === "mini";
  var p = new Phone(host, mini);
  sims.push(p);
  if (mini) return;
  var row = $(".tour", host.parentNode.parentNode);
  p.buttons = TOUR.map(function (s, i) {
    var b = put_in(row, "button", "", s.name); b.type = "button";
    b.addEventListener("click", function () { p.show(i); });
    return b;
  });
  p.node.addEventListener("click", function () { p.show((p.scene + 1) % TOUR.length); });
  p.show(0);
});
$$(".theme").forEach(function (b) {
  b.addEventListener("click", function () {
    light = !light;
    b.textContent = light ? "Show dark mode" : "Show light mode";
    sims.forEach(function (p) { p.theme(); });
  });
});
// only a phone you can see moves
setInterval(function () {
  sims.forEach(function (p) { if (p.node.offsetParent && !document.hidden) p.tick(); });
}, 200);
// a phone that was hidden when built has no height yet, so settle it at the newest line when shown
function settle() { sims.forEach(function (p) { p.lines.scrollTop = p.lines.scrollHeight; }); }
addEventListener("hashchange", function () { setTimeout(settle, 260); });
setTimeout(settle, 60);

