// Home, job board, job page, apply, my applications.
PAGES.home = async () => {
  const [jobs, saved] = [await Store.listJobs(), await Store.saved()], teen = await Store.teen(), recs = (await Store.recommended()).slice(0, 3);
  const picks3 = jobs.sort((a, b) => b.posted - a.posted).filter((j, i, l) => l.findIndex(x => x.type === j.type) === i).slice(0, 3);
  const tool = (h, i, t) => `<a href="#${h}">${icon(i)}${t}${icon('next')}</a>`;
  return `
<section class="navy hero"><div class="wrap">
  <div class="txt"><h1 tabindex="-1">Your first job starts here</h1>
    <p class="lead">You don’t need to know someone to get hired. Find jobs in ${esc(CONFIG.city)} that you’re old enough for, apply, and see where you stand.</p>
    <div class="row"><a class="btn lime" href="#jobs">${icon('search')}Find a job</a><a class="btn" href="#ready">Get ready first</a></div>
    <div class="ages"><span>Show me jobs for age</span>${[16, 17, 18].map(a => `<button data-act="age" data-age="${a}">${a}</button>`).join('')}</div></div>
  ${HERO_ART}
</div></section>
<section class="sec wrap"><h2>How it works</h2><div class="how">
  <div>${icon('search')}<h3>Find a job that fits</h3><p>Filter by your age, the type of work, your schedule and pay.</p></div>
  <div>${icon('send')}<h3>Apply in a few minutes</h3><p>Answer a few short questions. No experience or resume needed.</p></div>
  <div>${icon('list')}<h3>See where you stand</h3><p>Your tracker shows if an employer is interested, so you’re not left guessing.</p></div>
</div></section>
<section class="sec wrap tight"><div class="row split"><h2>${recs.length ? `Picked for you, ${esc(teen.firstName)}` : 'New on the board'}</h2><a class="btn sm" href="#jobs">See all ${jobs.length} jobs</a></div><div class="grid">${recs.length ? recs.map(x => matchCard(x, saved)).join('') : picks3.map(j => jobCard(j, saved)).join('')}</div></section>
<section class="sec wrap tight"><h2>Browse by type of work</h2><div class="cats">${Object.entries(TYPES).map(([k, t]) => { const n = jobs.filter(j => j.type === k).length; return `<button class="cat" data-act="cat" data-type="${k}"><span class="pic">${ART[k]}</span><b>${t}</b><small>${plural(n, 'job')}</small></button>`; }).join('')}</div></section>
${teen ? '' : `<section class="sec wrap tight"><div class="joinband"><div><h2>Get jobs picked for you</h2><p>Make a free account, tell us what you like, and keep your resume and applications in one place.</p><a class="btn lime" href="#join">Make a free account</a></div>${collage(['animals', 'tutoring', 'outdoors', 'retail'])}</div></section>`}
<section class="limeband sec"><div class="wrap duo"><div><h2>Never had a job? Start with practice.</h2><p class="lead">Four free tools and short video lessons to help you walk in prepared.</p></div>
  <div class="tools">${tool('ready-quiz', 'quiz', 'Take the job-match quiz')}${tool('ready-resume', 'doc', 'Build your resume')}${tool('ready-interview', 'chat', 'Practice an interview')}${tool('ready-checklist', 'list', 'First-job checklist')}${tool('plus', 'play', 'Watch video lessons')}</div></div></section>
<section class="sec wrap duo"><div><h2>Built with safety in mind</h2><p class="lead">Every business is reviewed before its jobs appear.</p><a class="btn" href="#safety">How to stay safe</a></div>
  <ul class="stackv" style="list-style:none;padding:0;margin:0"><li class="row" style="flex-wrap:nowrap">${icon('user')}<span>Employers can’t see your last name, email or phone until they mark that they’re interested.</span></li><li class="row" style="flex-wrap:nowrap">${icon('shield')}<span>If you’re under 18, a parent or guardian should know before you apply.</span></li><li class="row" style="flex-wrap:nowrap">${icon('flag')}<span>Every listing has a report button.</span></li></ul></section>
<section class="navy sec"><div class="wrap duo"><div><h2>Own a local business?</h2><p class="lead">Teens in ${esc(CONFIG.city)} are looking for their first job. Post yours and manage every applicant in one place.</p></div><div class="row"><a class="btn lime" href="#signup">Create a business profile</a><a class="btn" href="#employers">See how it works</a></div></div></section>`;
};
ACTIONS.age = async b => { await Store.setPref('filters', { age: b.dataset.age }); go('jobs'); };
ACTIONS.cat = async b => { const f = await Store.pref('filters', {}); await Store.setPref('filters', { age: f.age, type: [b.dataset.type] }); go('jobs'); };
ACTIONS.save = async b => {
  const on = await Store.toggleSaved(b.dataset.id);
  b.setAttribute('aria-pressed', on); toast(on ? 'Job saved' : 'Removed from saved jobs');
  if (b.dataset.label) b.lastChild.textContent = on ? 'Saved' : 'Save job';
  if ($('#board-results')) drawBoard();
};

/* Job board */
const readFilters = () => { const f = $('#filters'); return { ...values(f), type: all(f, 'type'), schedule: all(f, 'schedule') }; };
async function drawBoard() {
  const f = readFilters(), saved = await Store.saved(), q = f.q.toLowerCase();
  const list = (await Store.listJobs()).filter(j =>
    (!f.age || j.minAge <= +f.age) && (!f.type.length || f.type.includes(j.type)) && (!f.schedule.length || j.schedule.some(s => f.schedule.includes(s))) &&
    (!f.pay || j.payMax >= +f.pay) && (!f.saved || saved.includes(j.id)) &&
    (!q || [j.title, j.business.name, j.business.area, j.desc, TYPES[j.type]].join(' ').toLowerCase().includes(q)));
  list.sort(f.sort === 'pay' ? (a, b) => b.payMax - a.payMax : (a, b) => b.posted - a.posted);
  const box = $('#board-results'); if (!box) return;
  $('#count').textContent = plural(list.length, 'job');
  box.innerHTML = list.length ? `<div class="grid">${list.map(j => jobCard(j, saved)).join('')}</div>`
    : f.saved && !saved.length ? empty('save', 'No saved jobs yet', 'Tap the bookmark on any job to keep it here.', '<button class="btn lime" data-act="clear">Show all jobs</button>')
    : empty('search', 'No jobs match those filters', 'Try removing one or two, or look at everything.', '<button class="btn lime" data-act="clear">Clear filters</button>');
  Motion.pics(); await Store.setPref('filters', f);
}
PAGES.jobs = async () => {
  const f = await Store.pref('filters', {});
  return { html: `<div class="wrap sec"><h1 tabindex="-1">Find jobs in ${esc(CONFIG.city)}</h1>
  <form id="filters" class="board" data-form="filters">
    <details class="filters card" ${matchMedia('(min-width:901px)').matches ? 'open' : ''}><summary>Filters</summary>
      <fieldset><legend>Your age</legend>${picks('age', [['', 'Any'], [16, '16'], [17, '17'], [18, '18']], [f.age || ''], 'radio')}</fieldset>
      <fieldset><legend>Type of work</legend>${picks('type', Object.entries(TYPES), f.type)}</fieldset>
      <fieldset><legend>Schedule</legend>${picks('schedule', Object.entries(SCHEDULES), f.schedule)}</fieldset>
      ${field('pay', 'Pay', { options: [['', 'Any pay'], [18, 'Up to $18 or more an hour'], [20, 'Up to $20 or more an hour'], [22, 'Up to $22 or more an hour']], value: f.pay })}
      <label class="check"><input type="checkbox" name="saved" value="1" ${f.saved ? 'checked' : ''}>Saved jobs only</label>
      <button type="button" class="btn sm" data-act="clear">Clear filters</button>
    </details>
    <div><div class="two">${field('q', 'Search', { type: 'search', value: f.q, hint: '' })}${field('sort', 'Sort by', { options: [['new', 'Newest first'], ['pay', 'Highest pay first']], value: f.sort })}</div>
      <p aria-live="polite"><b id="count"></b></p><div id="board-results"></div></div>
  </form></div>`, after() { const el = $('#filters'); el.addEventListener('input', drawBoard); return drawBoard(); } };
};
FORMS.filters = () => {};
ACTIONS.clear = async () => { await Store.setPref('filters', {}); render(true); };

/* One job */
const gone = () => `<div class="wrap sec">${empty('search', 'This job isn’t available', 'It may have been filled, paused or removed.', '<a class="btn lime" href="#jobs">See open jobs</a>')}</div>`;
const li = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
PAGES.job = async id => {
  const j = await Store.getJob(id); if (!j) return gone();
  const saved = await Store.saved(), mine = (await Store.myApplications()).find(a => a.jobId === id), b = j.business;
  const fact = (i, t, d) => `<div>${icon(i)}<span><dt>${t}</dt><dd>${d}</dd></span></div>`;
  return `<div class="wrap sec">${back('jobs', 'All jobs')}<div class="detail"><div>
    <div class="pic wide">${ART[j.type]}</div><h1 tabindex="-1">${esc(j.title)}</h1><p class="lead">${esc(b.name)}, ${esc(b.area)}</p>
    <div class="tags" style="margin-bottom:24px">${verified(b)}<span class="tag">${TYPES[j.type]}</span>${sampleTag(j)}</div>
    ${CONFIG.isDemo && j.sample ? note('This is a sample job from a made-up business. You can practice applying, but nothing is sent to anyone.', 'quiz') : ''}
    <p>${esc(j.desc)}</p><h3>What you’ll do</h3>${li(j.tasks)}<h3>What they’re looking for</h3>${li(j.needs)}
    <h3>About ${esc(b.name)}</h3><p>${esc(b.about)}</p>
    ${j.minAge < 18 ? `<p class="mute small">Under 18? You may need a work permit, and ${esc(CONFIG.state)} limits your hours on school days. <a href="${CONFIG.laborRulesUrl}" target="_blank" rel="noopener">Check state rules</a></p>` : ''}
    <button class="btn plain bad sm" data-act="report" data-id="${esc(id)}">${icon('flag')}Report this job</button>
  </div><aside class="card side"><dl class="facts">${fact('cash', 'Pay', pay(j) + ' an hour')}${fact('user', 'Minimum age', j.minAge)}${fact('clock', 'Schedule', sched(j.schedule))}${fact('list', 'Hours', esc(j.hours))}${fact('pin', 'Area', esc(b.area))}</dl>
    <div class="stackv">${mine ? `<div>${statusTag(mine.status)}</div><a class="btn" href="#applications">See my application</a>` : j.live ? `<a class="btn lime" href="#apply-${esc(id)}">Apply for this job</a>` : '<b>Not taking applications right now</b>'}
    <button class="btn savebtn" data-act="save" data-label="1" data-id="${esc(id)}" aria-pressed="${saved.includes(id)}">${icon('save')}<span>${saved.includes(id) ? 'Saved' : 'Save job'}</span></button></div></aside></div></div>`;
};
ACTIONS.report = b => openDlg(`<form data-form="report" data-id="${esc(b.dataset.id)}"><h2 id="dlg-h">Report this job</h2><p>If you feel unsafe right now, leave and call 911 or an adult you trust.</p>
  ${field('reason', 'What’s wrong?', { req: 1, options: [['', 'Choose one'], 'It asks for money or bank details', 'It seems fake', 'The work sounds unsafe or illegal for my age', 'Someone made me uncomfortable', 'Something else'].map(x => Array.isArray(x) ? x : [x, x]) })}
  ${field('note', 'Anything else? (optional)', { area: 1, max: 600 })}<div class="row"><button class="btn lime">Send report</button><button type="button" class="btn" data-act="close">Cancel</button></div></form>`);
ACTIONS.close = closeDlg;
FORMS.report = async f => { const v = values(f); await Store.report(f.dataset.id, v.reason, v.note); closeDlg(); toast(CONFIG.isDemo ? 'Report added to the demo review desk' : 'Thanks. We’ll look into it.'); };

/* Apply */
PAGES.apply = async id => {
  const j = await Store.getJob(id); if (!j || !j.live) return gone();
  const p = await Store.pref('me', {}), filters = await Store.pref('filters', {});
  return { html: `<div class="wrap sec narrow">${back('job-' + esc(id), 'Back to the job')}<h1 tabindex="-1">Apply: ${esc(j.title)}</h1><p class="lead">${esc(j.business.name)}. This takes about three minutes.</p>
  ${CONFIG.gameNotice ? note('This job is part of a video game, so it isn’t a real opening. Your answers stay in this browser.', 'quiz') : ''}
  ${CONFIG.isDemo ? note('This is a demo. Your answers stay in this browser and aren’t sent to anyone.', 'quiz') : ''}
  <form data-form="apply" data-id="${esc(id)}">
    <div class="two">${field('firstName', 'First name', { req: 1, auto: 'given-name', value: p.firstName, max: 40 })}${field('lastName', 'Last name', { req: 1, auto: 'family-name', value: p.lastName, max: 40 })}</div>
    <fieldset><legend>How old are you?</legend>${picks('age', [[16, '16'], [17, '17'], [18, '18']], [p.age || filters.age || ''], 'radio')}</fieldset>
    <div class="two">${field('email', 'Email', { req: 1, type: 'email', auto: 'email', value: p.email })}${field('phone', 'Phone (optional)', { type: 'tel', auto: 'tel', value: p.phone, max: 25 })}</div>
    <fieldset><legend>When can you work?</legend>${picks('availability', Object.entries(SCHEDULES), p.availability)}</fieldset>
    ${field('why', 'Why would you be good at this job?', { req: 1, area: 1, max: 800, hint: 'Two or three sentences is plenty. School, sports, chores and volunteering all count. Leave out your last name, address and contact details.' })}
    <label class="check" id="guard"><input type="checkbox" name="guardianOk" value="1"><span>A parent or guardian knows I’m applying for this job<small>Needed if you’re under 18.</small></span></label>
    ${note('The employer sees your first name, age, when you’re free and your answer. Your last name, email and phone show only if they mark that they’re interested.')}
    <p class="err" role="alert"></p><button class="btn lime">${icon('send')}Send application</button>
  </form></div>`, after() {
    const f = $('form[data-form=apply]'), sync = () => { $('#guard').hidden = $('#guard').style.display = values(f).age === '18' ? 'none' : ''; };
    f.addEventListener('change', sync); sync();
  } };
};
FORMS.apply = async f => {
  const v = values(f), d = { ...v, age: +v.age, availability: all(f, 'availability'), guardianOk: !!v.guardianOk };
  if (!d.age) return showErr(f, 'Choose your age.');
  if (!d.availability.length) return showErr(f, 'Choose at least one time you can work.');
  try { await Store.apply(f.dataset.id, d); } catch (e) { return showErr(f, e.message); }
  const { why, guardianOk, ...me } = d; await Store.setPref('me', me);
  toast(CONFIG.isDemo ? 'Practice application added to your tracker' : 'Application sent'); go('applications'); Motion.confetti();
};

/* Tracker */
PAGES.applications = async () => {
  const list = await Store.myApplications(), news = await Store.unseen(); await Store.markSeen(); const n = s => list.filter(a => a.status === s).length;
  const steps = s => `<ul class="steps"><li class="on">Applied</li><li class="${s === 'interested' ? 'on' : s === 'declined' ? 'no' : ''}">${s === 'applied' ? 'Waiting to hear back' : STATUS[s]}</li></ul>`;
  const next = { applied: 'The employer hasn’t answered yet. Keep applying while you wait.', interested: 'They can now see your contact details, so check your email and phone. Practice a few questions, and meet in public or with an adult the first time.', declined: 'It happens to everyone. Try another job that fits your schedule.' };
  return `<div class="wrap sec"><h1 tabindex="-1">My applications</h1>${list.length ? `
  <div class="nums">${Object.keys(STATUS).map(s => `<div><b>${n(s)}</b><span>${s === 'applied' ? 'Waiting' : STATUS[s]}</span></div>`).join('')}</div>
  <div class="stackv">${list.map(a => `<article class="card"><div class="row split"><div><h3 style="margin:0"><a href="#job-${esc(a.jobId)}">${esc(a.job.title)}</a></h3><span class="mute">${esc(a.job.business.name)}, applied ${ago(a.date)}</span></div><div class="tags">${news.includes(a.id) ? '<span class="tag">New</span>' : ''}${statusTag(a.status)}</div></div>
    ${steps(a.status)}${a.reply ? `<div class="reply"><span class="avatar">${esc(a.job.business.name[0])}</span><div><b>${esc(a.job.business.name)}</b><p>${esc(a.reply)}</p></div></div>` : ''}<p>${next[a.status]}</p><div class="row">${a.status === 'interested' ? '<a class="btn lime sm" href="#ready-interview">Practice interview</a>' : a.status === 'declined' ? '<a class="btn lime sm" href="#jobs">Find another job</a>' : ''}<button class="btn plain sm" data-act="withdraw" data-id="${esc(a.id)}">Withdraw application</button></div></article>`).join('')}</div>
  ${CONFIG.isDemo ? `<p class="mute small" style="margin-top:24px">To see a status change in this demo, open the same business in <a href="#employers">For employers</a> and answer your own application.</p>` : ''}`
  : `<p class="lead">After you apply, each job shows up here with one of three statuses.</p><div class="grid" style="margin-bottom:28px">${[['applied', 'Your application was sent and the employer hasn’t answered yet.'], ['interested', 'They can now see how to contact you. Watch your email and phone.'], ['declined', 'They chose someone else this time.']].map(([s, t]) => `<div class="card">${statusTag(s)}<p style="margin:12px 0 0">${t}</p></div>`).join('')}</div>${empty('send', 'No applications yet', 'Find a job you like and send your first one.', '<a class="btn lime" href="#jobs">Find a job</a>')}`}</div>`;
};
ACTIONS.withdraw = async b => { if (await ask('Withdraw this application?', 'The employer will no longer see it. You can apply again while the job is open.', 'Withdraw')) { await Store.withdraw(b.dataset.id); render(true); toast('Application withdrawn'); } };
