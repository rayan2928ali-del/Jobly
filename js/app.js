// Router and event wiring. Pages live at plain hashes: #jobs, #job-j1, #apply-j1.
const WITH_ID = ['watch', 'job', 'apply', 'edit', 'applicants'];
const NAV = { plus: 'ready', 'plus-join': 'ready', watch: 'ready', job: 'jobs', apply: 'jobs', signup: 'employers', dashboard: 'employers', post: 'employers', edit: 'employers', applicants: 'employers', profile: 'employers' };
let turn = 0;

async function render(stay) {
  const me = ++turn, h = location.hash.slice(1) || 'home', m = h.match(/^([a-z]+)-(.+)$/);
  let name = h, id;
  if (m && WITH_ID.includes(m[1])) [, name, id] = m;
  if (!Object.hasOwn(PAGES, name) || (WITH_ID.includes(name) && !id)) name = 'missing';
  let page = await PAGES[name](id); if (me !== turn) return;
  if (typeof page === 'string') page = { html: page };
  $('#main').innerHTML = page.html;
  if (page.after) await page.after();
  await drawAccount(name); await drawBadge();
  const nav = name.startsWith('ready') ? 'ready' : NAV[name] || name;
  $$('#nav a').forEach(a => a.getAttribute('href') === '#' + nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  const h1 = $('#main h1'); document.title = name === 'home' || !h1 ? 'Jobly | A website from a video game' : h1.textContent + ' | Jobly';
  if (!stay) { scrollTo(0, 0); if (booted) (h1 || $('#main')).focus({ preventScroll: true }); }
  if (booted) document.documentElement.classList.remove('intro');
  const tab = $('.tabs [aria-current]'); if (tab) tab.parentElement.scrollLeft = tab.offsetLeft - tab.parentElement.offsetLeft - 16;
  Motion.page(stay); booted = true;
  if (parent !== window) parent.postMessage({ page: h, title: document.title }, '*'); // Tells the in-game browser what to show in the address bar.
}
let booted = false;

/* Replies from businesses */
async function drawBadge() {
  const n = (await Store.unseen()).length, a = $('#nav a[href="#applications"]');
  a.innerHTML = 'My applications' + (n ? ` <span class="badge">${n}<span class="sr"> new</span></span>` : '');
  $('#menu').classList.toggle('dot', n > 0);
}
async function checkReplies() {
  const got = await Store.processReplies(); if (!got.length) return;
  const last = got[got.length - 1];
  toast(got.length > 1 ? `${got.length} businesses answered your applications` : last.status === 'interested' ? `${last.job.business.name} is interested in you!` : `${last.job.business.name} answered your application`);
  if (got.some(a => a.status === 'interested')) Motion.confetti();
  if (/^#(applications|account)$/.test(location.hash)) render(true); else drawBadge();
}
setInterval(checkReplies, 3000);

const menu = open => { $('#nav').classList.toggle('open', open); $('#menu').setAttribute('aria-expanded', open); $('#menu').innerHTML = icon(open ? 'x' : 'menu'); };
ACTIONS.menu = () => menu(!$('#nav').classList.contains('open'));
ACTIONS.skip = () => $('#main').focus();
ACTIONS.theme = () => {
  const root = document.documentElement, dark = (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  root.dataset.theme = dark ? 'light' : 'dark'; try { localStorage.setItem('jobly.theme', root.dataset.theme); } catch (e) {}
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (b) return ACTIONS[b.dataset.act](b);
  const a = e.target.closest('a[href^="#"]'); if (!a) return;
  menu(false); if (innerWidth < 600) Chat.close();
  if (a.hash === location.hash) { e.preventDefault(); render(); }
});
document.addEventListener('submit', e => { const f = e.target; if (FORMS[f.dataset.form]) { e.preventDefault(); FORMS[f.dataset.form](f); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { menu(false); Chat.close(); } });
addEventListener('hashchange', () => render());

$('#city').textContent = CONFIG.city;
if (CONFIG.gameNotice) $('#fiction').textContent = 'Jobly is part of a video game. Its jobs and businesses are fictional.'; else $('#fiction').remove();
if (CONFIG.isDemo) $('#demo').textContent = 'Demo site: the jobs and businesses are made up, and what you enter is saved only in this browser.'; else $('#demo').remove();
$('#theme').innerHTML = icon('moon'); Motion.start(); menu(false); Chat.draw(); render().then(checkReplies);
