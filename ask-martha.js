/* Ask Martha: the scripted studio guide.
   Add this line just before </body> on any page:
     <script src="ask-martha.js" data-page="home" defer></script>
   data-page is home, industry or content. It picks the pop-up line and starter questions.
   To change what the guide says, edit PAGES and the answers in reply() below.
   Anything it doesn't recognise is sent to email. */
(() => {
'use strict';
const EMAIL = 'collabs.marthamyway@gmail.com';
const mail = (subject, body) => 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + (body ? '&body=' + encodeURIComponent(body) : '');

/* ---------- Per-page pop-up and starter questions ---------- */
const PAGES = {
  home: {
    nudge: 'Not sure where to start? Ask us!',
    starters: ['What do you create?', 'Do you make travel content?', 'How do I get your rates?', 'How do we work together?']
  },
  industry: {
    nudge: 'Looking for your product category? Ask us!',
    starters: ['Which industries do you cover?', 'What’s in Fashion?', 'Do you do wig installs?', 'How do I get your rates?']
  },
  content: {
    nudge: 'Which style fits your brand? Ask us!',
    starters: ['What’s in the Signature collection?', 'Do you do unboxings?', 'What is LOB?', 'What is Neurodivergent-Led Content?']
  }
};
const NUDGE_DELAY = 5000;   // ms before the pop-up appears
const NUDGE_HIDE = 15000;   // ms before it tucks itself away again

/* ---------- Links the answers can point to ---------- */
const LINK = {
  industry: ['Browse By Industry', 'byindustry.html'],
  content: ['Browse By Content Style', 'bycontent.html'],
  rates: ['Request the rate card', mail('Creative Studio | Rate Card Request')],
  email: ['Email us', mail('Creative Studio | Collaboration')]
};

/* ---------- What the studio offers ---------- */
const INDUSTRIES = [
  [/\b(make-?up|beauty|cosmetics?|glam|skin ?care|lipstick|foundation|kosmetik|schminke)\b/, 'Makeup', ['Storytelling & Brand Shoutouts', 'Tutorials', 'Comparisons', 'Before & After']],
  [/\b(wigs?|hair|lace|frontals?|braids?|extensions?|haare|per.cken?)\b/, 'Wigs & Hair', ['Unboxing', 'Before & After', 'Wig Installation Tutorials', 'Authentic & Natural UGC']],
  [/\b(fashion|cloth(es|ing)|outfits?|accessor\w*|jewell?ery|bags?|shoes|boots|dresses|mode|kleidung|schmuck)\b/, 'Fashion & Accessories', ['Unboxing', 'Creative Cinematic Commercials (CCC)', 'Luxury on a Budget (LOB)', 'Slideshows & Photo Carousels']],
  [/\b(tech|technology|gadgets?|apps?|software|digital|electronics?|technik)\b/, 'Technology & AI', ['Problem & Solution', 'AI-Assisted Creative Production', 'Interactive Digital Experiences', 'Neurodivergent-Led Content']],
  [/\b(home|living|interiors?|decor|furniture|diy|kitchen|cleaning|wohnen|einrichtung)\b/, 'Home & Living', ['DIY', 'Problem & Solution', 'Aesthetic Videos', 'POV & Relatable Comedy']],
  [/\b(travel\w*|trips?|hotels?|hospitality|restaurants?|airbnb|tourism|destinations?|reisen?|urlaub)\b/, 'Travel & Hospitality', ['Reviews', 'Vlogs & Everyday Integration', 'Neurodivergent-Led Content', 'Where To & Travel Tips']]
];
// [pattern, style, collection, where it's used, optional extra line]
const STYLES = [
  [/unbox|first impression/, 'Unboxing & First Impressions', 'Commercial', 'fashion and wigs & hair'],
  [/before.{0,6}after|transformation/, 'Before & After', 'Commercial', 'makeup and wigs & hair'],
  [/problem|solution/, 'Problem & Solution', 'Commercial', 'tech, home & living and makeup comparisons'],
  [/tutorial|how-to|demo|install/, 'Tutorials & Product Demonstrations', 'Commercial', 'makeup, wigs & hair (including wig installs) and home DIY'],
  [/natural|authentic/, 'Authentic & Natural UGC', 'Commercial', 'wigs & hair and travel reviews'],
  [/aesthetic/, 'Aesthetic Videos', 'Creative', 'home & living'],
  [/cinematic|\bccc\b/, 'Creative Cinematic Commercials (CCC)', 'Creative', 'fashion'],
  [/storytell|shout.?outs?/, 'Storytelling & Brand Shoutouts', 'Creative', 'makeup'],
  [/\blob\b|luxury/, 'Luxury on a Budget (LOB) Fashion', 'Creative', 'fashion', 'It shows how to get a high-end look without the high-end price.'],
  [/\bpov\b|comedy|relatable|funny|skits?/, 'POV & Relatable Comedy', 'Creative', 'home & living'],
  [/\bai\b|artificial intelligence|generative/, 'AI-Assisted Creative Production', 'Signature', 'tech'],
  [/slide ?shows?|carousels?|photo|pictures/, 'Slideshows & Photo Carousels', 'Signature', 'fashion'],
  [/vlogs?|day in (the|my) life|everyday/, 'Vlogs & Everyday Product Integration', 'Signature', 'travel, including where-to and travel tips'],
  [/neuro|audhd|adhd|autis|sensory/, 'Neurodivergent-Led Content', 'Signature', 'travel and tech', 'It’s sensory-aware content made from an AuDHD perspective.'],
  [/interactive|websites?\b/, 'Interactive Digital Experiences', 'Signature', 'tech']
];
const COLLECTIONS = {
  Commercial: ['Unboxing & First Impressions', 'Before & After', 'Problem & Solution', 'Tutorials & Product Demonstrations', 'Authentic & Natural UGC'],
  Creative: ['Aesthetic Videos', 'Creative Cinematic Commercials', 'Storytelling & Brand Shoutouts', 'Luxury on a Budget (LOB) Fashion', 'POV & Relatable Comedy'],
  Signature: ['AI-Assisted Creative Production', 'Slideshows & Photo Carousels', 'Vlogs & Everyday Product Integration', 'Neurodivergent-Led Content', 'Interactive Digital Experiences']
};
const list = items => items.length < 2 ? items.join('') : items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];

/* ---------- The answers (checked top to bottom, first match wins) ----------
   say(text, [links], [follow-up questions])
   German keywords are understood too; replies stay in English. */
const say = (text, links = [], next = []) => ({text, links, next});
const ASK = {
  create: 'What do you create?', rates: 'How do I get your rates?', work: 'How do we work together?',
  industries: 'Which industries do you cover?', styles: 'What styles do you offer?'
};
function match(q) {
  const words = q.split(/\s+/).length;

  if (/^(hi|hey|hello|hallo|hiya|moin|servus|good (morning|afternoon|evening)|guten (morgen|tag|abend))\b/.test(q) && words <= 4)
    return say('Hi! We’re the Martha, My Way studio guide. Ask us about what we create, a particular industry or how to work together.', [], [ASK.create, ASK.rates]);
  if (/\b(thanks?|thank you|thx|danke|cheers)\b/.test(q) && words <= 5)
    return say('You’re welcome! Anything else, just ask.');

  if (/\b(rates?|pric\w*|costs?|charges?|fees?|quotes?|how much|budget|preis\w*|kost(en|et)|honorar|angebot|wie viel)\b/.test(q) && !/on a budget|\blob\b/.test(q))
    return say('We share our current rates on request. Tap below and we’ll send you the rate card.', [LINK.rates], [ASK.work]);
  if (/availab|turnaround|deadline|timeline|how (long|fast|soon)|\bbook(ing)?\b|schedule|\bdates?\b|verf.gbar|termin|zeitraum|buchen|\bwann\b/.test(q))
    return say('That depends on the project. Email us your brief and timeline and we’ll confirm what’s possible.', [LINK.email], [ASK.rates]);
  if (/usage|rights|licen[cs]|whitelist|paid ads?|spark ads?|raw (files|footage)|exclusiv|nutzungsrecht/.test(q))
    return say('Usage rights, ads and file handovers are agreed per project. Email us what you need and we’ll talk it through.', [LINK.email], [ASK.rates]);
  if (/contact|e-?mail|reach|collab|work (together|with)|\bhire\b|partner|get started|\bbrief\b|pitch|\bdm\b|kontakt|zusammenarbeit|anfrage/.test(q))
    return say('The best way to start is an email with your brand, the product, your timeline and where you plan to use the content.', [LINK.email], [ASK.rates]);
  if (/samples?|examples?|portfolio|your work|previous work|past work|showreel|show me|beispiel/.test(q))
    return say('We’re adding samples now. In the meantime you can browse the planned collections by industry or by content style.', [LINK.industry, LINK.content], [ASK.industries, ASK.styles]);

  if (/what (do|can) you (do|make|create|offer)|services|what is ugc|ugc mean|what kind|what you (do|make|create)|was (machst|macht|bietest|bietet)|leistungen/.test(q))
    return say('We create English-language UGC, lifestyle photography and interactive projects for makeup, wigs & hair, fashion, tech, home and travel brands. There are 15 content styles, grouped into Commercial, Creative and Signature collections.', [LINK.industry, LINK.content], [ASK.industries, ASK.styles]);
  if (/who (is|are)|about (you|martha)|martha'?s? background|tell me about (you|martha)|wer (ist|bist|seid)/.test(q))
    return say('Martha is a Berlin-based lifestyle creator and creative technologist. She brings a West African AuDHD perspective to English-language work across beauty, fashion, tech, home and travel.', [], [ASK.create]);
  if (/berlin|germany|based|where are you|located|location|languages?|english|german|deutsch|sprache|standort|wo (bist|seid)/.test(q))
    return say('We’re based in Berlin and create content in English.', [], [ASK.work]);

  for (const name of Object.keys(COLLECTIONS))
    if (new RegExp('\\b' + name.toLowerCase() + '\\b' + (name === 'Creative' ? '\\s+(collection|styles?)' : '')).test(q))
      return say('Our ' + name + ' collection includes ' + list(COLLECTIONS[name]) + '.', [LINK.content],
        Object.keys(COLLECTIONS).filter(n => n !== name).map(n => 'What’s in the ' + n + ' collection?'));
  if (/collections?|kollektion/.test(q))
    return say('We have three collections: Commercial, Creative and Signature, with five styles in each.', [LINK.content],
      Object.keys(COLLECTIONS).map(n => 'What’s in the ' + n + ' collection?'));
  if (/industr|niches?|categor|which (brands|products)|what (brands|products)|branche/.test(q))
    return say('We cover six industries: ' + list(INDUSTRIES.map(i => i[1])) + '.', [LINK.industry], ['What’s in Fashion?', 'What’s in Tech?', 'What’s in Travel?']);

  for (const [test, title, collection, where, extra] of STYLES)
    if (test.test(q))
      return say(title + ' is one of our ' + collection + ' styles, mainly for ' + where + '.' + (extra ? ' ' + extra : ''), [LINK.content], [ASK.rates, ASK.industries]);
  for (const [test, name, items] of INDUSTRIES)
    if (test.test(q))
      return say('Our ' + name + ' collection covers ' + list(items) + '. Open By Industry and tap ' + name.split(' ')[0] + ' to see it.', [LINK.industry], [ASK.rates, ASK.styles]);
  if (/styles?|formats?|types? of (content|videos?)|stil/.test(q))
    return say('We work in 15 content styles across three collections: Commercial, Creative and Signature.', [LINK.content],
      Object.keys(COLLECTIONS).map(n => 'What’s in the ' + n + ' collection?'));
  return null;
}

/* Typo help: if nothing matched, swap near-misses ("makup", "unboxng") for known words and try once more */
const VOCAB = ('makeup beauty cosmetics wigs hair fashion clothes outfit accessories jewellery technology gadgets interior '
  + 'travel hotel restaurant hospitality unboxing tutorial tutorials installation cinematic storytelling luxury comedy relatable '
  + 'aesthetic carousel carousels slideshow photography vlogs neurodivergent interactive website transformation authentic natural '
  + 'rates price pricing contact email available availability collaborate collaboration samples portfolio examples '
  + 'industries industry styles collection collections signature commercial creative problem solution berlin english').split(' ');
function distance(a, b) {
  const row = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]; row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = temp;
    }
  }
  return row[b.length];
}
const fixTypos = q => q.replace(/[a-zäöüß]{5,}/g, word => {
  if (VOCAB.includes(word)) return word;
  const limit = word.length >= 8 ? 2 : 1;
  let best = word, bestScore = limit + 1;
  for (const v of VOCAB) {
    if (Math.abs(v.length - word.length) > limit) continue;
    const d = distance(word, v);
    if (d < bestScore) { best = v; bestScore = d; }
  }
  return best;
});

function reply(raw) {
  const q = raw.toLowerCase().replace(/[’']/g, "'").trim();
  return match(q) || match(fixTypos(q)) ||
    say('That one’s best answered by Martha directly. Email us your question and we’ll get back to you.',
      [['Email this question', mail('Question from the studio', raw)]], [ASK.create]);
}

/* ---------- Building the guide ---------- */
const script = document.currentScript;
const page = PAGES[script && script.dataset.page] ? script.dataset.page : 'home';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const host = document.createElement('div');
host.id = 'ask-martha';
host.dataset.page = page;
const root = host.attachShadow({mode: 'open'});
root.innerHTML = `<style>
:host{all:initial;position:fixed;z-index:40;left:max(3vw,env(safe-area-inset-left));bottom:max(4vh,env(safe-area-inset-bottom));font:16px/1.45 system-ui,sans-serif;color:#590b1b}
*{box-sizing:border-box}
button,input{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:3px solid #fff;box-shadow:0 0 0 6px #570616;outline-offset:1px}
.jewel{color:#fff2d5;border:2px solid transparent;background:linear-gradient(167deg,#94172a,#6d0416 54%,#480412) padding-box,linear-gradient(160deg,#af6b25,#fff7c0 28%,#da9037 60%,#ffe696 85%,#ae621c) border-box;box-shadow:inset 0 0 0 1px #ffda813d,0 3px 9px #37040e57;text-shadow:0 1px 2px #3f0212;border-radius:100px}
#launch{display:flex;align-items:center;gap:8px;min-height:46px;font:bold clamp(15px,1.2vw,21px) Georgia,'Times New Roman',serif;padding:4px 16px 4px 4px}
.avatar{flex:none;width:2.45em;aspect-ratio:1;border-radius:50%;border:1px solid #ffdc86;background:#fff url(assets/martha.jpg) 50% 1%/123% auto no-repeat}
@media(hover:hover){.jewel:hover{filter:brightness(1.16)}}
@media(prefers-reduced-motion:no-preference){.jewel{transition:filter .2s,translate .2s}.jewel:hover{translate:0 -2px}#launch:hover .avatar,.wave .avatar{animation:hop .42s ease-out}@keyframes hop{50%{transform:translateY(-5px) rotate(-6deg)}}}
/* Away from the homepage, phones get the avatar only */
@media(max-width:700px){:host(:not([data-page=home])) #launch{padding:4px}:host(:not([data-page=home])) .label{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(orientation:portrait){:host{left:4%;bottom:max(3.5vh,env(safe-area-inset-bottom))}}
@media(max-height:499px) and (orientation:landscape){#launch{font-size:14px}}

#nudge{position:absolute;left:0;bottom:calc(100% + 12px);width:max-content;max-width:min(250px,56vw);background:#fff8ea;border:2px solid #d8a64e;border-radius:18px 18px 18px 4px;padding:10px 34px 10px 14px;box-shadow:0 8px 24px #2d021359;font-size:15px}
#nudge[hidden]{display:none}
#nudge p{margin:0;cursor:pointer}
#nudge button{position:absolute;top:2px;right:2px;width:32px;height:32px;border:0;background:none;font-size:20px;line-height:1;color:#770e23}
@media(max-width:700px){#nudge{left:calc(100% + 10px);bottom:0;max-width:calc(92vw - 100%);font-size:14px;padding:8px 30px 8px 12px;border-radius:18px 18px 18px 4px}}
@media(prefers-reduced-motion:no-preference){#nudge:not([hidden]){animation:rise .35s ease-out}@keyframes rise{from{opacity:0;transform:translateY(8px)}}}

dialog{width:min(440px,92vw);height:min(620px,85dvh);background:#fff8ea;color:#590b1b;border:2px solid #d8a64e;border-radius:24px;padding:0;box-shadow:0 24px 70px #2d021359;overflow:hidden}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#27020cb0;backdrop-filter:blur(5px)}
header{display:flex;align-items:center;gap:10px;padding:14px 56px 12px 16px;border-bottom:1px solid #e5cbae}
header .avatar{font-size:20px}
h2{margin:0;font:bold 22px Georgia,serif}
header p{margin:0;font-size:13px;opacity:.8}
#close{position:absolute;right:8px;top:8px;border:0;background:none;width:44px;height:44px;font-size:30px;color:#590b1b}
#log{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.msg{max-width:85%;padding:10px 14px;border-radius:16px;overflow-wrap:anywhere}
.msg p{margin:0}
.bot{align-self:flex-start;background:#f4e6d0;border-bottom-left-radius:4px}
.you{align-self:flex-end;background:#6d0416;color:#fff2d5;border-bottom-right-radius:4px}
.msg a{display:inline-block;margin-top:8px;margin-right:12px;color:#770e23;font-weight:600}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips.next{margin-top:-4px}
.chips button{border:1px solid #bb985f;background:#fff;border-radius:100px;padding:8px 12px;font-size:14px;min-height:40px;text-align:left}
.chips button:hover{background:#f4e6d0}
.typing span{display:inline-block;width:7px;height:7px;margin:0 2px;border-radius:50%;background:#a0707a}
@media(prefers-reduced-motion:no-preference){.typing span{animation:blink 1s infinite}.typing span:nth-child(2){animation-delay:.2s}.typing span:nth-child(3){animation-delay:.4s}@keyframes blink{50%{opacity:.25}}}
form{display:flex;gap:6px;padding:12px 16px 16px;border-top:1px solid #e5cbae}
input{min-width:0;flex:1;border:1px solid #bb985f;border-radius:12px;padding:12px;font-size:16px;background:#fff}
form button{padding:0 18px}
.note{font-size:12px;text-align:center;margin:0 0 10px;opacity:.75}
.note a{color:inherit}
</style>
<div id="nudge" hidden><p></p><button type="button" aria-label="Dismiss">×</button></div>
<button id="launch" class="jewel" type="button" aria-haspopup="dialog"><span class="avatar" aria-hidden="true"></span><span class="label">Ask Martha</span></button>
<dialog aria-labelledby="t">
  <button id="close" type="button" aria-label="Close">×</button>
  <header><span class="avatar" aria-hidden="true"></span><div><h2 id="t">Ask Martha</h2><p>Studio guide · quick answers</p></div></header>
  <div id="log" role="log" aria-live="polite"></div>
  <form><input type="text" aria-label="Ask a question" placeholder="Do you make travel videos?" maxlength="250" autocomplete="off" required><button class="jewel">Ask</button></form>
  <p class="note">For anything else: <a href="${mail('Creative Studio | Collaboration')}">${EMAIL}</a></p>
</dialog>`;

const $ = s => root.querySelector(s);
const launch = $('#launch'), dlg = $('dialog'), log = $('#log'), input = $('input'), nudge = $('#nudge');
const {nudge: nudgeText, starters} = PAGES[page];

function bubble(who, text, links = []) {
  const div = document.createElement('div');
  div.className = 'msg ' + who;
  const p = document.createElement('p');
  p.textContent = text;
  div.append(p);
  for (const [label, href] of links) {
    const a = document.createElement('a');
    a.textContent = label + ' ›';
    a.href = href;
    div.append(a);
  }
  log.append(div);
  log.scrollTop = log.scrollHeight;
  return div;
}
function chips(questions) {
  const row = document.createElement('div');
  row.className = 'chips';
  for (const s of questions) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = s;
    b.onclick = () => ask(s);
    row.append(b);
  }
  log.append(row);
  log.scrollTop = log.scrollHeight;
}
function answer(a) {
  log.querySelectorAll('.chips.next').forEach(c => c.remove());   // keep only the latest follow-ups
  bubble('bot', a.text, a.links);
  if (a.next.length) { chips(a.next); log.lastChild.classList.add('next'); }
}
function ask(text) {
  text = text.trim();
  if (!text) return;
  bubble('you', text);
  const a = reply(text);
  if (reduced.matches) return answer(a);
  const dots = bubble('bot typing', '');
  dots.firstChild.innerHTML = '<span></span><span></span><span></span>';
  dots.setAttribute('aria-label', 'typing');
  setTimeout(() => { dots.remove(); answer(a); }, 550);
}
function greet() {
  bubble('bot', 'Hi, we’re Martha’s studio guide. Pick a question or type your own.');
  chips(starters);
}
function open() {
  hideNudge();
  if (!log.childElementCount) greet();
  dlg.showModal();
  input.focus();
}

$('form').onsubmit = e => { e.preventDefault(); ask(input.value); input.value = ''; };
launch.onclick = open;
$('#close').onclick = () => dlg.close();
dlg.onclick = e => {               // click on the dimmed backdrop closes it
  const r = dlg.getBoundingClientRect();
  if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dlg.close();
};

/* ---------- The pop-up nudge: once per visit, on the first page they land on ---------- */
let hideTimer;
function hideNudge() { nudge.hidden = true; clearTimeout(hideTimer); }
$('#nudge p').textContent = nudgeText;
$('#nudge p').onclick = open;
$('#nudge button').onclick = hideNudge;
const seenKey = 'askMartha.nudged';
let seen = false;
try { seen = sessionStorage.getItem(seenKey); } catch {}
if (!seen) {
  let tries = 0;
  const tryNudge = () => {
    if (dlg.open) return;                                       // they already found it
    if (document.querySelector('dialog[open]') && ++tries < 6) return setTimeout(tryNudge, 4000); // wait until the page's own panel closes
    nudge.hidden = false;
    launch.classList.add('wave');
    try { sessionStorage.setItem(seenKey, '1'); } catch {}
    hideTimer = setTimeout(hideNudge, NUDGE_HIDE);
  };
  // On the homepage's first view, cartoon Martha hops into the button first (home-intro.js)
  if (document.documentElement.dataset.intro === 'playing')
    document.addEventListener('martha:intro-done', () => setTimeout(tryNudge, 250), {once: true});
  else setTimeout(tryNudge, NUDGE_DELAY);
}
// Little catch-bounce when cartoon Martha lands in the button
document.addEventListener('martha:intro-done', () => {
  launch.classList.remove('wave'); void launch.offsetWidth; launch.classList.add('wave');
});

document.body.append(host);
if (page === 'content') document.body.style.paddingBottom = '84px'; // keeps the footer links clear of the button
})();
