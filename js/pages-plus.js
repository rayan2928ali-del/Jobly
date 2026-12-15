// Jobly Plus: the monthly plan and its video lessons.
// The plan uses in-game money. Nothing here takes a card or charges anyone.

/* Extra pictures for the lessons */
const LESSON_ART = (() => {
  const s = (bg, body) => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${bg}" d="M0 0h320v180H0z"/>${body}</svg>`;
  const bad = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#e5533d"/><path d="m${x - 6} ${y - 6} 12 12m0-12-12 12" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`;
  return {
    wear: s('#d9f3a6', `<path d="M30 26h260" stroke="#7a4a2b" stroke-width="7" stroke-linecap="round"/>
      <g class="a-sway" style="transform-origin:50% 0"><path d="M108 26v10l-34 16h68z" fill="none" stroke="#8fa3c0" stroke-width="4"/><path d="m80 50 18-6q10 12 20 0l18 6 20 28-17 12-7-9v62H84V81l-7 9-17-12z" fill="#34548a"/><path d="M122 46l14 4 20 28-17 12-7-9v62h-16z" fill="#2a3f66"/><path d="m98 44 10 14 10-14 6 4-9 18-7-7-7 7-9-18z" fill="#fff"/><path d="M108 66v72" stroke="#1d3054" stroke-width="2"/><g fill="#A3E635"><circle cx="108" cy="80" r="2.5"/><circle cx="108" cy="98" r="2.5"/><circle cx="108" cy="116" r="2.5"/></g></g>
      <g class="a-sway d2" style="transform-origin:50% 0"><path d="M210 26v14" stroke="#8fa3c0" stroke-width="4"/><path d="M184 40h52l6 100h-25l-7-66-7 66h-25z" fill="#b58149"/><path d="M212 40h24l6 100h-25z" fill="#9a6a38"/><path d="M184 40h52v9h-52z" fill="#5c3a1c"/></g>
      <path d="M0 160h320v20H0z" fill="#86c521"/><path d="M244 160v-16h16c4 8 20 8 26 16zM262 160v-12h14c4 6 18 6 22 12z" fill="#101C30"/>`),
    avoid: s('#f6d9d0', `<path d="m58 46 16-6q10 10 20 0l16 6 18 24-15 11-6-7v60H61V74l-6 7-15-11z" fill="#8fa3c0"/><path d="m66 92 10 8-8 8 12 6M96 110l6 10" stroke="#5d7191" stroke-width="4" fill="none" stroke-linecap="round"/>${bad(120, 44)}
      <g transform="translate(146 68) rotate(-8)"><path d="M0 22c0-30 30-30 30 0 0 14-4 22-4 34 0 22-22 22-22 0 0-12-4-20-4-34z" fill="#ffb347"/><path d="M3 34c2-10 7-16 12-20 5 4 10 10 12 20" fill="none" stroke="#2a3f66" stroke-width="5" stroke-linecap="round"/></g><g transform="translate(182 64) rotate(8)"><path d="M0 22c0-30 30-30 30 0 0 14-4 22-4 34 0 22-22 22-22 0 0-12-4-20-4-34z" fill="#ffb347"/><path d="M3 34c2-10 7-16 12-20 5 4 10 10 12 20" fill="none" stroke="#2a3f66" stroke-width="5" stroke-linecap="round"/></g>${bad(216, 62)}
      <path d="M238 76h34v48a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12z" fill="#7a5fc0"/><path d="M246 76V62h18v14z" fill="#463b7d"/><g fill="none" stroke="#7a5fc0" stroke-width="4" stroke-linecap="round"><path class="a-steam" d="M248 54c-6-8 6-11 0-20"/><path class="a-steam d2" d="M262 54c-6-8 6-11 0-20"/></g>${bad(284, 74)}<path d="M0 156h320v24H0z" fill="#d9744a"/>`),
    pack: s('#cfdcef', `<path d="M0 140h320v40H0z" fill="#c98f52"/><path d="M0 140h320v6H0z" fill="#dda968"/><path d="M60 66a36 36 0 0 1 72 0v78H60z" fill="#34548a"/><path d="M110 40c14 4 22 14 22 26v78h-22z" fill="#2a3f66"/><path d="M82 32c0-18 28-18 28 0" fill="none" stroke="#1d3054" stroke-width="6"/><path d="M70 96h52v34H70z" fill="#A3E635"/><path d="M70 104h52" stroke="#5f9212" stroke-width="3"/>
      <g class="a-bob"><path d="M164 58h54v74h-54z" fill="#fff"/><path d="M172 70h28M172 82h38M172 92h34M172 102h38M172 112h24" stroke="#8fa3c0" stroke-width="4" stroke-linecap="round"/><path d="M172 70h28" stroke="#101C30" stroke-width="5" stroke-linecap="round"/></g><path d="m238 136 34-60 8 5-34 59-9 6z" fill="#ffd75e"/><path d="m238 136 8 4-9 6z" fill="#2b1a12"/>`),
    clock: s('#1d3054', `<circle class="a-glow" cx="160" cy="84" r="66" fill="#A3E635" opacity=".18"/><circle cx="160" cy="84" r="52" fill="#fff"/><circle cx="160" cy="84" r="52" fill="none" stroke="#A3E635" stroke-width="8"/><g stroke="#101C30" stroke-linecap="round"><path d="M160 42v8M160 118v8M118 84h8M194 84h8" stroke-width="4"/><path d="M160 84V58" stroke-width="6"/><path d="m160 84-20-12" stroke-width="6"/></g><circle cx="160" cy="84" r="5" fill="#e5533d"/><path d="M120 34c-12-10-28 4-18 16zM200 34c12-10 28 4 18 16zM128 128l-12 16M192 128l12 16" fill="#A3E635" stroke="#A3E635" stroke-width="7" stroke-linecap="round"/><path d="M0 148h320v32H0z" fill="#27406d"/>`),
    talk: s('#dbe6f6', `<path d="M0 150h320v30H0z" fill="#2a3f66"/><g class="a-bob"><path d="M36 30h132a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16H82l-24 22v-22H36a16 16 0 0 1-16-16V46a16 16 0 0 1 16-16z" fill="#101C30"/><path d="M42 54h110M42 74h76" stroke="#A3E635" stroke-width="8" stroke-linecap="round"/></g><g class="a-bob d2"><path d="M182 74h100a14 14 0 0 1 14 14v28a14 14 0 0 1-14 14h-10v18l-20-18h-70a14 14 0 0 1-14-14V88a14 14 0 0 1 14-14z" fill="#A3E635"/><path d="M190 94h82M190 112h50" stroke="#101C30" stroke-width="7" stroke-linecap="round"/></g>`),
    phone: s('#e4f6c4', `<rect x="112" y="14" width="96" height="176" rx="16" fill="#101C30"/><rect x="120" y="26" width="80" height="160" rx="7" fill="#fff"/><path d="M120 33a7 7 0 0 1 7-7h66a7 7 0 0 1 7 7v19h-80z" fill="#34548a"/><path d="M130 41h34" stroke="#fff" stroke-width="5" stroke-linecap="round"/><g class="a-bob"><path d="M128 64h52v34h-52z" fill="#dbe6f6"/><path d="M134 74h38M134 86h24" stroke="#5d7191" stroke-width="4" stroke-linecap="round"/><path d="M140 108h52v36h-52z" fill="#A3E635"/><path d="M147 119h36M147 132h22" stroke="#101C30" stroke-width="4" stroke-linecap="round"/></g><path class="a-twinkle" d="m244 50 5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="#86c521"/><path class="a-twinkle d2" d="m72 92 4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="#86c521"/>`)
  };
})();
const lessonArt = k => LESSON_ART[k] || ART[k];

const SCENE_SECONDS = 7;
const lessonTime = l => { const s = l.scenes.length * SCENE_SECONDS; return l.video ? 'Video' : s + ' seconds'; };
const CLIPS = LESSONS.filter(l => l.scenes?.length || l.video);
const planDate = t => new Date(t).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });

PAGES.plus = async () => {
  const p = await Store.plus(), seen = await Store.pref('watched', []), price = money(CONFIG.plusPrice);
  const card = l => {
    const open = p.active || l.free;
    return `<article class="card job haspic lesson ${open ? '' : 'locked'}"><div class="pic">${lessonArt(l.art)}<span class="playdot">${icon(open ? 'play' : 'lock')}</span></div>
      <h3><a href="#${open ? 'watch-' + l.id : 'plus-join'}">${l.title}</a></h3><p class="biz">${l.about}</p><div class="tags" style="margin-top:auto"><span class="tag">${l.video ? 'Video' : lessonTime(l)}</span>${seen.includes(l.id) ? '<span class="tag">Watched</span>' : ''}${p.active ? '' : l.free ? '<span class="tag ok">Free</span>' : '<span class="tag">Plus</span>'}</div></article>`;
  };
  return readyPage('plus', 'Video lessons', 'Short videos on what to wear, what to bring and what to say.', `
    ${p.active ? `<div class="planbar"><div><h3>You have Jobly Plus</h3><p>${p.canceled ? `Canceled. You can watch until ${planDate(p.until)}.` : `${price} a month. Renews ${planDate(p.until)}.`}</p></div>${p.canceled ? '<button class="btn" data-act="plusjoin">Keep my plan</button>' : '<button class="btn" data-act="pluscancel">Cancel plan</button>'}</div>`
    : `<div class="planbar navy"><div><h2>Jobly Plus</h2><ul class="ticks"><li>${icon('check')}All ${CLIPS.length} video lessons</li><li>${icon('check')}Watch as many times as you like</li><li>${icon('check')}Cancel whenever you want</li></ul></div><div class="price"><p><b>${price}</b> a month</p><a class="btn lime" href="#plus-join">Get Jobly Plus</a></div></div>`}
    <div class="grid">${CLIPS.map(card).join('')}</div>`);
};

PAGES['plus-join'] = async () => {
  const p = await Store.plus(); if (p.active) return PAGES.plus();
  return `<div class="wrap sec narrow">${back('plus', 'Video lessons')}<h1 tabindex="-1">Get Jobly Plus</h1><p class="lead">Every video lesson, for ${money(CONFIG.plusPrice)} a month.</p>
    <div class="card"><dl class="facts"><div>${icon('cash')}<span><dt>Today</dt><dd>${money(CONFIG.plusPrice)}${CONFIG.gameNotice ? ' in game money' : ''}</dd></span></div><div>${icon('clock')}<span><dt>After that</dt><dd>${money(CONFIG.plusPrice)} each month until you cancel</dd></span></div></dl>
    <p>${CONFIG.gameNotice ? 'This uses in-game money. You won’t be asked for a card, and no real money is charged.' : 'No card needed. You can cancel whenever you want.'}</p><div class="row"><button class="btn lime" data-act="plusjoin">Subscribe for ${money(CONFIG.plusPrice)} a month</button><a class="btn" href="#plus">Not now</a></div></div></div>`;
};
ACTIONS.plusjoin = async () => { await Store.joinPlus(); toast('You have Jobly Plus'); Motion.confetti(); go('plus'); };
ACTIONS.pluscancel = async () => { const p = await Store.plus(); if (await ask('Cancel Jobly Plus?', `You can keep watching until ${planDate(p.until)}. After that, you won’t pay again.`, 'Cancel plan')) { await Store.cancelPlus(); render(true); toast('Plan canceled'); } };

/* Player */
const Player = (() => {
  let l, i = 0, playing = false, timer;
  const stop = () => { clearTimeout(timer); playing = false; };
  const draw = () => {
    if (!$('#pl')) return stop();
    const s = l.scenes[i], last = i === l.scenes.length - 1;
    $('#pl-art').innerHTML = lessonArt(s[0]); $('#pl-h').textContent = s[1]; $('#pl-t').textContent = s[2];
    $('#pl-cap').classList.remove('enter2'); void $('#pl-cap').offsetWidth; $('#pl-cap').classList.add('enter2');
    $('#pl-bar').innerHTML = l.scenes.map((_, n) => `<i class="${n < i ? 'full' : n === i ? (playing ? 'run' : 'here') : ''}"></i>`).join('');
    $('#pl-play').innerHTML = icon(playing ? 'pause' : 'play') + `<span>${playing ? 'Pause' : last ? 'Watch again' : 'Play'}</span>`;
    $('#pl-prev').disabled = !i; $('#pl-next').disabled = last;
  };
  const finish = async () => { stop(); draw(); const w = await Store.pref('watched', []); if (!w.includes(l.id)) await Store.setPref('watched', [...w, l.id]); };
  const tick = () => { clearTimeout(timer); if (playing) timer = setTimeout(() => { if (i === l.scenes.length - 1) return finish(); i++; draw(); tick(); }, SCENE_SECONDS * 1000); };
  ACTIONS.plplay = () => { if (!playing && i === l.scenes.length - 1) i = 0; playing = !playing; draw(); tick(); };
  ACTIONS.plstep = b => { i = Math.max(0, Math.min(l.scenes.length - 1, i + +b.dataset.d)); draw(); tick(); };
  addEventListener('hashchange', stop);
  return { open(x) { stop(); l = x; i = 0; draw(); } };
})();

PAGES.watch = async id => {
  const k = CLIPS.findIndex(x => x.id === id), l = CLIPS[k]; if (!l) return PAGES.missing();
  if (!l.free && !(await Store.plus()).active) return PAGES['plus-join']();
  const next = CLIPS[k + 1];
  return { html: `<div class="wrap sec watch">${back('plus', 'Video lessons')}<h1 tabindex="-1">${l.title}</h1>
    ${l.video ? `<video id="pl-video" controls playsinline preload="metadata" src="${esc(l.video)}"></video>` : `<section id="pl" class="player" aria-label="${l.title}"><div class="pic" id="pl-art"></div><div id="pl-cap" class="cap" aria-live="polite"><h2 id="pl-h"></h2><p id="pl-t"></p></div>
      <div class="plbar" id="pl-bar" aria-hidden="true"></div><div class="plctl"><button class="btn lime" id="pl-play" data-act="plplay"></button><button class="icon" id="pl-prev" data-act="plstep" data-d="-1" aria-label="Back one part">${icon('prev')}</button><button class="icon" id="pl-next" data-act="plstep" data-d="1" aria-label="Skip to next part">${icon('next')}</button></div></section>`}
    <div class="row split" style="margin-top:24px"><p class="mute" style="margin:0">${l.about}</p>${next ? `<a class="btn" href="#watch-${next.id}">Next: ${next.title}</a>` : '<a class="btn" href="#ready-interview">Practice an interview</a>'}</div></div>`,
    after() { if (!l.video) Player.open(l); else $('#pl-video').addEventListener('ended', async () => { const w = await Store.pref('watched', []); if (!w.includes(l.id)) await Store.setPref('watched', [...w, l.id]); }); } };
};
