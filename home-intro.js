/* Homepage entrance: the tagline types itself, the two buttons rise and glow,
   then cartoon Martha hops in, waves, points at the buttons and hops into the
   Ask Martha button. Plays once per visit. Skipped when the visitor's device
   asks for reduced motion. The gold shimmer on the buttons plays on every visit.
   Needs: assets/martha-present.webp, martha-wave.webp, martha-point.webp */
(() => {
'use strict';
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav = [...document.querySelectorAll('nav a')];
const tag = document.querySelector('.tag');

/* ---------- Styles ---------- */
const css = document.createElement('style');
css.textContent = `
nav a{position:relative;overflow:hidden}
nav a::before{content:"";position:absolute;inset:0;pointer-events:none;border-radius:inherit;
  background:linear-gradient(105deg,transparent 35%,#fff3c455 47%,#ffffffa0 50%,#fff3c455 53%,transparent 65%) no-repeat;
  background-size:250% 100%;background-position:160% 0}
@media(prefers-reduced-motion:no-preference){
  nav a::before{animation:shimmer 7s ease-in-out 3s infinite}
  nav a + a::before{animation-delay:3.25s}
}
@keyframes shimmer{0%,82%{background-position:160% 0}100%{background-position:-60% 0}}
.tag .typed:after{content:"";display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-.12em;background:currentColor;animation:caret .8s steps(1) infinite}
.tag .typed.done:after{display:none}
@keyframes caret{50%{opacity:0}}
.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
#cartoon{position:absolute;pointer-events:none;height:clamp(170px,36vh,340px);aspect-ratio:450/640;
  left:max(3vw,env(safe-area-inset-left));bottom:calc(max(4vh,env(safe-area-inset-bottom)) + 54px);
  transform-origin:50% 100%;filter:drop-shadow(0 6px 8px #2d021366)}
#cartoon img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;opacity:0}
#cartoon img.on{opacity:1}
@media(orientation:portrait){#cartoon{height:clamp(140px,26vh,260px);left:3%;bottom:calc(max(3.5vh,env(safe-area-inset-bottom)) + 54px)}}
@media(max-height:499px) and (orientation:landscape){#cartoon{height:min(48vh,200px);bottom:calc(4vh + 48px)}}`;
document.head.append(css);

if (!html.classList.contains('intro') || reduced) { html.classList.remove('intro'); return; }

/* From here on: the first homepage view of this visit */
html.dataset.intro = 'playing';                 // ask-martha.js waits for us before its pop-up
html.classList.remove('intro');
try { sessionStorage.setItem('marthaIntro', '1'); } catch {}
const done = () => { delete html.dataset.intro; document.dispatchEvent(new Event('martha:intro-done')); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const ease = 'cubic-bezier(.2,.8,.3,1)';

/* ---------- 1. Tagline types itself ---------- */
const full = tag.textContent.trim();
tag.innerHTML = '<span class="sr-only"></span><span class="typed" aria-hidden="true"></span>';
tag.firstChild.textContent = full;
const typed = tag.lastChild;
tag.animate([{opacity: 0}, {opacity: 1}], {duration: 400, delay: 200, fill: 'backwards'});
(async () => {
  await wait(350);
  for (let i = 1; i <= full.length; i++) { typed.textContent = full.slice(0, i); await wait(55); }
  await wait(600);
  typed.classList.add('done');
})();

/* ---------- 2. Buttons rise, then glow and bounce ---------- */
function glow(a) {
  return a.animate([
    {transform: 'scale(1)', filter: 'brightness(1)'},
    {transform: 'scale(1.06) translateY(-4px)', filter: 'brightness(1.35) drop-shadow(0 0 12px #ffd77a)', offset: .35},
    {transform: 'scale(.98)', filter: 'brightness(1.15) drop-shadow(0 0 8px #ffd77a)', offset: .6},
    {transform: 'scale(1)', filter: 'brightness(1)'}
  ], {duration: 750, easing: 'ease-out'}).finished;
}
nav.forEach((a, i) => {
  a.animate([{opacity: 0, transform: 'translateY(22px)'}, {opacity: 1, transform: 'none'}],
    {duration: 550, delay: 500 + i * 160, easing: ease, fill: 'backwards'})
   .finished.then(() => glow(a));
});

/* ---------- 3. Cartoon Martha ---------- */
const poses = ['present', 'wave', 'point'];
const box = document.createElement('div');
box.id = 'cartoon';
box.setAttribute('aria-hidden', 'true');
const img = {};
for (const p of poses) {
  img[p] = new Image();
  img[p].alt = '';
  img[p].src = 'assets/martha-' + p + '.webp';
  box.append(img[p]);
}
const show = p => poses.forEach(q => img[q].classList.toggle('on', q === p));

(async () => {
  // Only start if the drawings arrive quickly; a late cartoon would feel like a glitch.
  const ready = Promise.all(poses.map(p => img[p].decode()));
  const ok = await Promise.race([ready.then(() => true, () => false), wait(2500).then(() => false)]);
  if (!ok) return done();

  show('present');
  (document.querySelector('nav') || document.body.lastChild).before(box);   // behind the buttons, in front of the mirror
  const w = box.offsetWidth, startX = -(box.getBoundingClientRect().right + 20);

  // Three hops in from the left edge
  const hops = [];
  for (let i = 0; i <= 3; i++) {
    const x = startX * (1 - i / 3);
    hops.push({transform: `translate(${x}px,0) scale(1,.94)`, offset: i / 3});
    if (i < 3) hops.push({transform: `translate(${startX * (1 - (i + .5) / 3)}px,-${w * (.45 - i * .1)}px) scale(.97,1.04)`, offset: (i + .5) / 3});
  }
  hops[hops.length - 1].transform = 'translate(0,0) scale(1.03,.95)';
  await box.animate(hops, {duration: 1300, delay: 400, easing: 'linear', fill: 'backwards'}).finished;
  await box.animate([{transform: 'scale(1.03,.95)'}, {transform: 'scale(1)'}], {duration: 180, easing: 'ease-out'}).finished;

  // Wave hello
  show('wave');
  await box.animate([
    {transform: 'rotate(0)'}, {transform: 'rotate(-3deg)'}, {transform: 'rotate(2deg)'},
    {transform: 'rotate(-3deg)'}, {transform: 'rotate(0)'}
  ], {duration: 1100, easing: 'ease-in-out'}).finished;

  // Point at the buttons while they glow again
  show('point');
  box.animate([{transform: 'translateY(0)'}, {transform: 'translateY(-6px)'}, {transform: 'translateY(0)'}], {duration: 400, easing: 'ease-out'});
  await Promise.all(nav.map((a, i) => wait(i * 140).then(() => glow(a))));
  await wait(700);

  // Hop into the Ask Martha button
  const target = document.getElementById('ask-martha');
  const from = box.getBoundingClientRect();
  const to = target ? target.getBoundingClientRect() : {left: from.left, top: innerHeight - 50, width: 46, height: 46};
  const dx = to.left + 23 - (from.left + from.width / 2), dy = to.top + to.height / 2 - from.bottom;
  show('present');
  await box.animate([
    {transform: 'translate(0,0) scale(1)', opacity: 1},
    {transform: `translate(${dx * .5}px,${-from.height * .25}px) scale(.6)`, opacity: 1, offset: .45},
    {transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: 0}
  ], {duration: 650, easing: 'ease-in', fill: 'forwards'}).finished;
  box.remove();
  done();
})();
})();
