// Teen accounts: join, account page (job picks, resume, saved jobs), edit details.
const teenFields = (t = {}) => `
  <div class="two">${field('firstName', 'First name', { req: 1, auto: 'given-name', value: t.firstName, max: 40 })}${field('lastName', 'Last name', { req: 1, auto: 'family-name', value: t.lastName, max: 40 })}</div>
  ${field('email', 'Email', { req: 1, type: 'email', auto: 'email', value: t.email })}
  <fieldset><legend>How old are you?</legend>${picks('age', [[16, '16'], [17, '17'], [18, '18']], [t.age || ''], 'radio')}</fieldset>
  <fieldset><legend>What kind of work sounds good?</legend>${picks('interests', Object.entries(TYPES), t.interests)}<p class="hint" style="margin:8px 0 0">Pick as many as you like. We use these to choose jobs for you.</p></fieldset>
  <fieldset><legend>When can you work?</legend>${picks('availability', Object.entries(SCHEDULES), t.availability)}</fieldset>
  ${field('area', 'Area closest to you (optional)', { options: [['', 'Any area'], ...CONFIG.areas.map(a => [a, a])], value: t.area })}
  <p class="err" role="alert"></p>`;
const readTeen = f => {
  const v = values(f), d = { ...v, age: +v.age, interests: all(f, 'interests'), availability: all(f, 'availability') };
  if (!d.age) { showErr(f, 'Choose your age.'); return null; }
  if (!d.interests.length) { showErr(f, 'Choose at least one kind of work.'); return null; }
  if (!d.availability.length) { showErr(f, 'Choose at least one time you can work.'); return null; }
  return d;
};
const collage = types => `<div class="collage">${types.map(t => `<div class="pic">${ART[t]}</div>`).join('')}</div>`;

PAGES.join = async () => {
  if (await Store.teen()) return PAGES.account();
  const old = await Store.savedTeen(), me = await Store.pref('me', {}), quizTypes = await Store.pref('quizTypes', []);
  return `<div class="wrap sec builder"><div><h1 tabindex="-1">Make your free account</h1><p class="lead">Get jobs picked for you, and keep your resume, saved jobs and applications in one place.</p>
    ${old ? `<div class="card" style="margin-bottom:24px"><h3>Welcome back, ${esc(old.firstName)}</h3><button class="btn lime" data-act="teenin">Open my account</button></div>`
    : `${CONFIG.isDemo ? note('This is a demo, so there’s no password. Your account stays in this browser.', 'quiz') : ''}<form data-form="join">${teenFields({ ...me, interests: quizTypes })}<button class="btn lime">Create my account</button></form>`}
    <p class="small" style="margin-top:20px">Hiring instead? <a href="#signup">Create a business profile</a></p></div>
    <aside class="joinside">${collage(['animals', 'food', 'kids', 'events'])}<ul class="ticks"><li>${icon('check')}Jobs that match your age, interests and schedule</li><li>${icon('check')}One place for your resume</li><li>${icon('check')}Every application and its status</li></ul></aside></div>`;
};
FORMS.join = async f => { const d = readTeen(f); if (!d) return; await Store.createTeen(d); go('account'); toast('Welcome to Jobly, ' + d.firstName); Motion.confetti(); };
ACTIONS.teenin = async () => { await Store.teenIn(); go('account'); };
ACTIONS.teenout = async () => { await Store.teenOut(); go('home'); toast('Signed out'); };

const matchCard = ({ job, why }, saved) => jobCard(job, saved, why.length ? `<p class="why">${icon('check')}<span>${esc(why.join(', '))}</span></p>` : '');

PAGES.account = async () => {
  const t = await Store.teen(); if (!t) return PAGES.join();
  const [recs, saved, apps, r, done, jobs] = await Promise.all([Store.recommended(), Store.saved(), Store.myApplications(), Store.pref('resume', {}), Store.pref('checklist', []), Store.listJobs()]);
  const kept = jobs.filter(j => saved.includes(j.id)), total = CHECKLIST.flatMap(s => s.items).length, hasResume = Object.values(r).some(Boolean);
  const stat = (href, n, label) => `<a href="#${href}"><b>${n}</b><span>${label}</span></a>`;
  return `<section class="navy accthead"><div class="wrap"><div class="row"><span class="avatar big">${esc(t.firstName[0])}</span><div><h1 tabindex="-1">Hi, ${esc(t.firstName)}</h1><p>Age ${t.age}. Free: ${esc(sched(t.availability))}.</p></div></div>
      <div class="row"><a class="btn" href="#account-edit">Edit details</a><button class="btn plain" data-act="teenout">Sign out</button></div></div></section>
  <div class="wrap sec"><div class="nums links">${stat('applications', apps.length, apps.length === 1 ? 'Application' : 'Applications')}${stat('applications', apps.filter(a => a.status === 'interested').length, 'Interested employers')}${stat('ready-checklist', `${done.length}/${total}`, 'Checklist done')}</div>
    <div class="row split"><h2>Jobs you might like</h2><a class="btn sm" href="#jobs">See all jobs</a></div><p class="mute">Picked from your ${(await Store.pref('quizTypes', [])).length ? 'interests, quiz result' : 'interests'}, age and schedule. <a href="#account-edit">Change these</a></p>
    ${recs.length ? `<div class="grid">${recs.slice(0, 6).map(x => matchCard(x, saved)).join('')}</div>` : empty('search', 'No matches right now', 'Add more interests or times you can work to see more jobs.', '<a class="btn lime" href="#account-edit">Edit details</a>')}
  </div>
  <div class="soft"><div class="wrap sec"><h2>My resume</h2>${hasResume ? `<div class="resumebox"><section class="paper" aria-label="Your resume">${paper(r)}</section><div class="stackv"><p>Your resume is saved here. Bring a printed copy to interviews, or paste it into an email.</p><a class="btn lime" href="#ready-resume">Edit resume</a><button class="btn" data-act="copyresume">Copy as text</button>${window.top === window ? '<button class="btn" data-act="print">Print or save as PDF</button>' : ''}<p class="mute small">Employers on Jobly don’t see your resume unless you give it to them.</p></div></div>`
    : empty('doc', 'You haven’t made a resume yet', 'Answer seven short questions and it lays itself out. It’ll be saved right here.', '<a class="btn lime" href="#ready-resume">Build my resume</a>')}</div></div>
  <div class="wrap sec"><h2>Saved jobs</h2>${kept.length ? `<div class="grid">${kept.map(j => jobCard(j, saved)).join('')}</div>` : empty('save', 'No saved jobs yet', 'Tap the bookmark on any job to keep it here.', '<a class="btn lime" href="#jobs">Find a job</a>')}</div>`;
};

PAGES['account-edit'] = async () => {
  const t = await Store.teen(); if (!t) return PAGES.join();
  return `<div class="wrap sec narrow">${back('account', 'My account')}<h1 tabindex="-1">Edit your details</h1><form data-form="teenedit">${teenFields(t)}<button class="btn lime">Save changes</button></form><p class="small mute" style="margin-top:28px">Want everything gone? You can <a href="#privacy">erase all your data</a>.</p></div>`;
};
FORMS.teenedit = async f => { const d = readTeen(f); if (!d) return; await Store.updateTeen(d); go('account'); toast('Details saved. Your job picks are updated.'); };

// The button in the header
window.drawAccount = async name => {
  const t = await Store.teen(), a = $('#acct');
  a.href = t ? '#account' : '#join'; a.classList.toggle('in', !!t);
  a.innerHTML = t ? `<span class="avatar">${esc(t.firstName[0])}</span><span class="nm">${esc(t.firstName)}</span>` : 'Sign up';
  t ? a.setAttribute('aria-label', 'My account, ' + t.firstName) : a.removeAttribute('aria-label');
  /^(account|account-edit|join)$/.test(name) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
};
