// Get ready: quiz, resume builder, interview practice, checklist.
const readyPage = (tab, title, lead, body) => `<div class="wrap sec"><h1 tabindex="-1">${title}</h1><p class="lead">${lead}</p>
  <nav class="tabs" aria-label="Get ready">${[['ready-quiz', 'Job-match quiz'], ['ready-resume', 'Resume builder'], ['ready-interview', 'Interview practice'], ['ready-checklist', 'Checklist'], ['plus', 'Video lessons']].map(([h, t]) => `<a href="#${h}" ${h === tab ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>${body}</div>`;

PAGES.ready = async () => {
  const c = (h, i, t, d) => `<article class="card job"><span class="ticon">${icon(i)}</span><h3><a href="#${h}">${t}</a></h3><p class="mute" style="margin:0">${d}</p></article>`;
  return readyPage('', 'Get ready', 'Tools and videos for your first job. Your answers save in this browser.', `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))">
  ${c('ready-quiz', 'quiz', 'Job-match quiz', 'Five questions to find work that suits you.')}${c('ready-resume', 'doc', 'Resume builder', 'Fill in the blanks and get a clean one-page resume.')}${c('ready-interview', 'chat', 'Interview practice', 'Answer seven common questions, with tips and sample answers.')}${c('ready-checklist', 'list', 'First-job checklist', 'What to sort out before you apply, before day one and in week one.')}</div>`);
};

/* Quiz */
let quiz = [];
PAGES['ready-quiz'] = async () => {
  const wrap = b => readyPage('ready-quiz', 'What job suits you?', 'There are no wrong answers. Pick what feels most like you.', `<div class="${quiz.length < QUIZ.length ? 'narrow' : ''}">${b}</div>`);
  if (quiz.length < QUIZ.length) {
    const i = quiz.length, q = QUIZ[i];
    return wrap(`<b>Question ${i + 1} of ${QUIZ.length}</b><div class="prog"><i style="width:${i / QUIZ.length * 100}%"></i></div><h2>${q.q}</h2>${q.a.map(([t], k) => `<button class="opt" data-act="answer" data-k="${k}">${t}</button>`).join('')}${i ? `<button class="btn plain" data-act="quizback">${icon('prev')}Back</button>` : ''}`);
  }
  const score = {}; quiz.forEach((k, i) => Object.entries(QUIZ[i].a[k][1]).forEach(([t, n]) => score[t] = (score[t] || 0) + n));
  const [a, b] = Object.keys(score).sort((x, y) => score[y] - score[x]);
  await Store.setPref('quizTypes', [a, b]);
  const teen = await Store.teen(), age = teen ? teen.age : (await Store.pref('filters', {})).age || 18, saved = await Store.saved();
  const jobs = (await Store.listJobs()).filter(j => [a, b].includes(j.type) && j.minAge <= +age).sort((x, y) => score[y.type] - score[x.type]).slice(0, 6);
  return wrap(`<h2>Your best match: ${TYPES[a]}</h2><p class="lead">${TYPES[b]} could suit you too.</p><div class="row" style="margin-bottom:28px"><button class="btn lime" data-act="quizjobs" data-types="${a},${b}">See these on the job board</button><a class="btn" href="#${teen ? 'account' : 'join'}">${teen ? 'See my job picks' : 'Save this to an account'}</a><button class="btn plain" data-act="quizreset">Take it again</button></div>
    ${jobs.length ? `<div class="grid">${jobs.map(j => jobCard(j, saved)).join('')}</div>` : '<p>No open jobs in these types right now. Check back soon.</p>'}`);
};
ACTIONS.answer = b => { quiz.push(+b.dataset.k); render(); };
ACTIONS.quizback = () => { quiz.pop(); render(); };
ACTIONS.quizreset = () => { quiz = []; render(); };
ACTIONS.quizjobs = async b => { const f = await Store.pref('filters', {}); await Store.setPref('filters', { age: f.age, type: b.dataset.types.split(',') }); go('jobs'); };

/* Resume */
const RESUME = [
  ['name', 'Your name', {}], ['contact', 'Email and phone', { hint: 'Leave out your home address. Your city is enough.' }],
  ['about', 'About you', { area: 1, hint: 'One or two sentences. Example: Reliable junior who likes working with people and learns fast.' }],
  ['school', 'School and grade', { hint: 'Example: Your high school, 11th grade' }],
  ['exp', 'Things you’ve done', { area: 1, hint: 'Babysitting, sports, clubs, chores, volunteering. One per line. Start with an action word, like Led, Helped or Organized.' }],
  ['skills', 'Skills', { area: 1, hint: 'Example: Speaks Spanish, good with numbers, calm with kids' }],
  ['avail', 'When you can work', { hint: 'Example: Weekdays after 4, all day Saturday' }]
];
const paper = r => {
  const s = (k, t, ph) => `<h3>${t}</h3><p class="${r[k] ? '' : 'ghost'}">${esc(r[k] || ph)}</p>`;
  return `<h2>${esc(r.name || 'Your name')}</h2><p class="${r.contact ? '' : 'ghost'}">${esc(r.contact || 'Email and phone')}</p>${s('about', 'About me', 'A sentence or two about you')}${s('school', 'Education', 'Your school and grade')}<h3>Experience and activities</h3>${r.exp ? `<ul>${r.exp.split('\n').filter(x => x.trim()).map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="ghost">What you’ve done, one per line</p>'}${s('skills', 'Skills', 'What you’re good at')}${s('avail', 'Availability', 'When you can work')}`;
};
PAGES['ready-resume'] = async () => {
  const t = await Store.teen(), r = { ...(t ? { name: t.firstName + ' ' + t.lastName, contact: t.email, avail: sched(t.availability) } : {}), ...await Store.pref('resume', {}) }, framed = window.top !== window;
  return { html: readyPage('ready-resume', 'Build your resume', 'Type on the form and watch your resume fill in. It saves as you go.', `<div class="builder"><form id="resume" data-form="resume">${RESUME.map(([k, l, o]) => field(k, l, { ...o, value: r[k], max: o.area ? 900 : 120 })).join('')}
    <div class="row"><button type="button" class="btn lime" data-act="copyresume">Copy as text</button>${framed ? '' : '<button type="button" class="btn" data-act="print">Print or save as PDF</button>'}<button type="button" class="btn plain bad" data-act="clearresume">Clear</button></div><p class="small" style="margin-top:16px">${t ? 'Saved to <a href="#account">your account</a>.' : '<a href="#join">Make a free account</a> to see your resume next to your job picks.'}</p></form><section class="paper" id="paper" aria-label="Resume preview">${paper(r)}</section></div>`),
    after() { $('#resume').addEventListener('input', async e => { const v = values(e.currentTarget); $('#paper').innerHTML = paper(v); await Store.setPref('resume', v); }); } };
};
FORMS.resume = () => {};
ACTIONS.print = () => window.print();
ACTIONS.copyresume = async () => {
  const v = $('#resume') ? values($('#resume')) : await Store.pref('resume', {}); if (!v.name) return toast('Add your name first');
  copyText([v.name, v.contact, v.about && '\nABOUT ME\n' + v.about, v.school && '\nEDUCATION\n' + v.school, v.exp && '\nEXPERIENCE AND ACTIVITIES\n' + v.exp.split('\n').filter(x => x.trim()).map(x => '- ' + x).join('\n'), v.skills && '\nSKILLS\n' + v.skills, v.avail && '\nAVAILABILITY\n' + v.avail].filter(Boolean).join('\n'));
};
ACTIONS.clearresume = async () => { if (await ask('Clear your resume?', 'Everything you typed here will be erased. This can’t be undone.', 'Clear it')) { await Store.setPref('resume', {}); render(true); } };

/* Interview */
let qi = 0;
PAGES['ready-interview'] = async () => {
  const notes = await Store.pref('interview', {}), q = INTERVIEW[qi], done = INTERVIEW.filter((_, i) => notes[i]).length;
  return { html: readyPage('ready-interview', 'Practice an interview', 'Type your answer, then compare it with the tip and the sample answer.', `<div class="narrow"><b>Question ${qi + 1} of ${INTERVIEW.length}, ${done} answered</b><div class="prog"><i style="width:${done / INTERVIEW.length * 100}%"></i></div>
    <h2>${q.q}</h2>${note(q.tip, 'quiz')}${field('ans', 'Your answer', { area: 1, value: notes[qi], max: 1200 })}<details class="qa" style="margin-bottom:24px"><summary>See a sample answer</summary><p>${q.ex}</p><p class="mute small">Use it for ideas. Your own words and examples will sound better.</p></details>
    <div class="row split"><button class="btn" data-act="iv" data-d="-1" ${qi ? '' : 'disabled style="visibility:hidden"'}>${icon('prev')}Back</button>${qi < INTERVIEW.length - 1 ? `<button class="btn lime" data-act="iv" data-d="1">Next question${icon('next')}</button>` : '<a class="btn lime" href="#ready-checklist">Go to the checklist</a>'}</div></div>`),
    async after() { const k = qi; $('#f-ans').addEventListener('input', async e => { const n = await Store.pref('interview', {}); n[k] = e.target.value.trim(); await Store.setPref('interview', n); }); } };
};
ACTIONS.iv = async b => { qi += +b.dataset.d; render(); };

/* Checklist */
PAGES['ready-checklist'] = async () => {
  const on = await Store.pref('checklist', []), total = CHECKLIST.flatMap(s => s.items).length;
  return { html: readyPage('ready-checklist', 'First-job checklist', 'Tick things off as you go.', `<b id="cl-n">${on.length} of ${total} done</b><div class="prog"><i id="cl-p" style="width:${on.length / total * 100}%"></i></div><form id="cl" class="grid" data-form="cl">${CHECKLIST.map(s => `<fieldset class="card" style="margin:0"><h3>${s.t}</h3>${s.items.map(([k, t, d]) => `<label class="check"><input type="checkbox" name="c" value="${k}" ${on.includes(k) ? 'checked' : ''}><span>${t}<small>${d}</small></span></label>`).join('')}</fieldset>`).join('')}</form>
    <p class="small" style="margin-top:24px"><a href="${CONFIG.laborRulesUrl}" target="_blank" rel="noopener">See California’s rules for teen workers</a></p>`),
    after() { $('#cl').addEventListener('change', async e => { const c = all(e.currentTarget, 'c'); $('#cl-n').textContent = `${c.length} of ${total} done`; $('#cl-p').style.width = c.length / total * 100 + '%'; await Store.setPref('checklist', c); }); } };
};
FORMS.cl = () => {};
