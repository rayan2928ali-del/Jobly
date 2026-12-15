// Small helpers shared by every page.
window.PAGES = {};   // page name -> async (id) => html, or { html, after }
window.ACTIONS = {}; // data-act name -> (button) => {}
window.FORMS = {};   // data-form name -> (form) => {}

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const money = n => '$' + (n % 1 ? n.toFixed(2) : n);
const pay = j => money(j.payMin) + (j.payMax > j.payMin ? '–' + money(j.payMax) : '');
const ago = t => { const d = Math.floor((Date.now() - t) / 864e5); return d < 1 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; };
const sched = a => a.map(s => SCHEDULES[s]).join(', ');
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');

const ICONS = {
  food: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v2M12 3v2"/>',
  retail: '<path d="M5 8h14l1 13H4zM8.500 11V7a3.500 3.500 0 0 1 7 0v4"/>',
  kids: '<path d="M12 3 2 20h20zM12 11l-5 9M12 11l5 9"/>',
  animals: '<circle cx="6" cy="11" r="1.800"/><circle cx="10" cy="6" r="1.800"/><circle cx="15" cy="6" r="1.800"/><circle cx="19" cy="11" r="1.800"/><path d="M12.500 11c-3 0-5.500 4-5.500 6.500 0 3 3 2.500 5.500 2.500s5.500.500 5.500-2.500c0-2.500-2.500-6.500-5.500-6.500z"/>',
  outdoors: '<path d="M12 21V10M12 13c-5 0-7-3-7-7 5 0 7 3 7 7zM12 10c0-4 2-6 7-6 0 4-2 7-7 7"/>',
  tutoring: '<path d="M12 6c-2-2-5-2-9-2v14c4 0 7 0 9 2 2-2 5-2 9-2V4c-4 0-7 0-9 2zM12 6v14"/>',
  office: '<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>',
  events: '<path d="M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 8v10"/>',
  save: '<path d="M6 3h12v18l-6-5-6 5z"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>', send: '<path d="M21 3 3 10l7 4 4 7zM10 14 21 3"/>',
  check: '<path d="m4 12 6 6L20 6"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.500"/>',
  cash: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>', shield: '<path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6zM9 12l2 2 4-4"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  next: '<path d="M5 12h14M13 6l6 6-6 6"/>', prev: '<path d="M19 12H5M11 6l-6 6 6 6"/>', chat: '<path d="M4 4h16v13H11l-5 4v-4H4z"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', play: '<path d="M8 5v14l11-7z"/>', pause: '<path d="M8 5v14M16 5v14"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>', quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700M12 17v.010"/>', doc: '<path d="M6 3h8l4 4v14H6zM9 12h6M9 16h6"/>', flag: '<path d="M5 21V4h13l-3 4 3 4H5"/>', list: '<path d="m3 6 2 2 3-3M3 16l2 2 3-3M12 7h9M12 17h9"/>'
};
const icon = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

const STATUS = { applied: 'Applied', interested: 'Employer is interested', declined: 'Not selected' };
const statusTag = s => `<span class="tag ${s === 'interested' ? 'ok' : s === 'applied' ? 'dark' : ''}">${STATUS[s]}</span>`;
const sampleTag = x => CONFIG.isDemo && x.sample ? '<span class="tag dash">Sample</span>' : '';
const verified = b => b.status === 'verified' ? `<span class="tag">${icon('shield')}${CONFIG.isDemo && b.sample ? 'Reviewed (example)' : 'Verified'}</span>` : '';
const back = (href, text) => `<a class="back" href="#${href}">${icon('prev')}${text}</a>`;
const note = (html, ic = 'shield') => `<div class="note">${icon(ic)}<p>${html}</p></div>`;
const empty = (ic, title, text, btns = '') => `<div class="empty">${icon(ic)}<h3>${title}</h3><p>${text}</p><div class="row">${btns}</div></div>`;

const saveBtn = (j, saved) => `<button class="icon savebtn" data-act="save" data-id="${esc(j.id)}" aria-pressed="${saved.includes(j.id)}" aria-label="Save ${esc(j.title)}">${icon('save')}</button>`;
const jobCard = (j, saved, extra = '') => `<article class="card job haspic">
  <div class="pic">${ART[j.type]}</div>${saveBtn(j, saved)}${extra}
  <h3><a href="#job-${esc(j.id)}">${esc(j.title)}</a></h3>
  <p class="biz">${esc(j.business.name)}, ${esc(j.business.area)}</p>
  <div class="tags"><span class="tag">Age ${j.minAge}+</span>${j.schedule.map(s => `<span class="tag">${SCHEDULES[s]}</span>`).join('')}${sampleTag(j)}</div>
  <p class="pay"><span><b>${pay(j)}</b> an hour</span><span class="mute small">Posted ${ago(j.posted)}</span></p>
</article>`;

const field = (name, label, o = {}) => `<div class="f"><label for="f-${name}">${label}</label>${o.hint ? `<small id="h-${name}">${o.hint}</small>` : ''}${
  o.options ? `<select id="f-${name}" name="${name}" ${o.req ? 'required' : ''}>${o.options.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(o.value ?? '') ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`
  : o.area ? `<textarea id="f-${name}" name="${name}" ${o.req ? 'required' : ''} maxlength="${o.max || 1000}" ${o.hint ? `aria-describedby="h-${name}"` : ''}>${esc(o.value)}</textarea>`
  : `<input id="f-${name}" name="${name}" type="${o.type || 'text'}" value="${esc(o.value)}" ${o.req ? 'required' : ''} ${o.type === 'number' ? `min="${o.min}" max="${o.max}" step="0.25" inputmode="decimal"` : `maxlength="${o.max || 120}"`} autocomplete="${o.auto || 'off'}" ${o.hint ? `aria-describedby="h-${name}"` : ''}>`}</div>`;
const picks = (name, opts, chosen = [], type = 'checkbox') => `<div class="tags">${opts.map(([v, t]) => `<label class="pick"><input type="${type}" name="${name}" value="${esc(v)}" ${chosen.map(String).includes(String(v)) ? 'checked' : ''}>${esc(t)}</label>`).join('')}</div>`;
const values = f => Object.fromEntries([...new FormData(f)].map(([k, v]) => [k, v.trim()]));
const all = (f, n) => new FormData(f).getAll(n);
const showErr = (f, m) => { const e = $('.err', f); e.textContent = m; e.scrollIntoView({ block: 'center' }); };

let toastTimer;
const toast = m => { const t = $('#toast'); t.innerHTML = `<span>${esc(m)}</span>`; clearTimeout(toastTimer); toastTimer = setTimeout(() => t.innerHTML = '', 3800); };
const openDlg = html => { const d = $('#dlg'); d.innerHTML = html; d.showModal(); };
const closeDlg = () => $('#dlg').close();
const ask = (title, text, yes) => new Promise(done => {
  openDlg(`<h2 id="dlg-h">${title}</h2><p>${text}</p><div class="row"><button class="btn lime" id="dlg-y">${yes}</button><button class="btn" id="dlg-n">Go back</button></div>`);
  const d = $('#dlg'); let ok = false;
  $('#dlg-y').onclick = () => { ok = true; d.close(); }; $('#dlg-n').onclick = () => d.close();
  d.addEventListener('close', () => done(ok), { once: true });
});
const copyText = async t => { try { await navigator.clipboard.writeText(t); toast('Copied'); } catch (e) { toast('Copying is blocked here. Select the text and copy it yourself.'); } };
const go = h => { if (location.hash === '#' + h) render(); else location.hash = h; };
