// For employers: intro, sign up, dashboard, post/edit, applicants, profile. Plus the demo review desk.
const needBiz = async fn => { const b = await Store.me(); return b ? fn(b) : PAGES.employers(); };
const areaOpts = () => [['', 'Choose an area'], ...CONFIG.areas.map(a => [a, a])];
const bizFields = (b = {}) => `${field('name', 'Business name', { req: 1, value: b.name, max: 60, auto: 'organization' })}
  <div class="two">${field('kind', 'Type of business', { req: 1, value: b.kind, hint: 'Example: Bakery', max: 40 })}${field('area', 'Area', { req: 1, options: areaOpts(), value: b.area, hint: 'Where the work happens' })}</div>
  ${field('about', 'About your business', { req: 1, area: 1, value: b.about, max: 400, hint: 'What you do, and what it’s like to work there. Teens see this on every job you post.' })}
  ${field('email', 'Work email', { req: 1, type: 'email', value: b.email, auto: 'email', hint: 'Not shown to teens.' })}`;

PAGES.employers = async () => {
  const me = await Store.me(), mine = await Store.accounts();
  return `<section class="navy"><div class="wrap sec duo"><div><h1 tabindex="-1">Hire teens who are ready to start</h1><p class="lead">Post part-time and summer jobs in ${esc(CONFIG.city)}. See every applicant in one place.</p>
    <div class="row">${me ? `<a class="btn lime" href="#dashboard">Open ${esc(me.name)}</a>` : '<a class="btn lime" href="#signup">Create a business profile</a>'}</div></div>
    <div class="card"><h3>${CONFIG.isDemo ? 'Open a business in this demo' : 'Sign in'}</h3><p class="mute small">${CONFIG.isDemo ? 'No password needed here. The demo has no real accounts. Beanstalk Coffee already has sample applicants.' : 'Choose your business to manage its jobs and applicants.'}</p>
      <form data-form="login">${field('biz', 'Business', { options: [...mine.map(b => [b.id, b.name]), ...SEED.businesses.map(b => [b.id, b.name + (CONFIG.isDemo ? ' (sample)' : '')])] })}<button class="btn">Open dashboard</button></form></div></div></section>
  <section class="wrap sec"><h2>From sign-up to first hire</h2><div class="how"><div>${icon('shield')}<h3>Create your profile</h3><p>Tell teens who you are. Jobly reviews every new business before its jobs go live.</p></div><div>${icon('doc')}<h3>Post a job</h3><p>Set the age, pay and schedule. You can edit or pause it whenever you like.</p></div><div>${icon('user')}<h3>Meet applicants</h3><p>Read short answers, and mark who you’re interested in to see how to contact them.</p></div></div></section>
  <section class="limeband sec"><div class="wrap duo"><div><h2>Hiring under 18? Know the basics.</h2><p class="lead">Federal and state rules both apply, and the stricter one wins.</p><div class="row"><a class="btn" href="${CONFIG.federalRulesUrl}" target="_blank" rel="noopener">Federal rules</a><a class="btn" href="${CONFIG.laborRulesUrl}" target="_blank" rel="noopener">State rules</a></div></div>
    <ul><li>Some work is off limits under 18, including most driving, forklifts and power-driven meat slicers. Jobly sets these jobs to 18+ for you.</li><li>California limits work hours at 16 and 17, so check the rules and the work permit.</li><li>In California, most workers under 18 need a work permit before the first shift.</li><li>Training time is usually paid time.</li></ul></div></section>`;
};
FORMS.login = async f => { await Store.logIn(values(f).biz); go('dashboard'); };
ACTIONS.logout = async () => { await Store.logOut(); go('employers'); };

PAGES.signup = async () => `<div class="wrap sec narrow">${back('employers', 'For employers')}<h1 tabindex="-1">Create your business profile</h1><p class="lead">It takes about two minutes. You can write your first job right after.</p>
  ${CONFIG.isDemo ? note('This is a demo. Your profile stays in this browser, and no account is created.', 'quiz') : ''}
  <form data-form="signup">${bizFields()}<label class="check"><input type="checkbox" required><span>I’m allowed to hire for this business, and I’ll follow the labor rules for workers under 18</span></label><p class="err" role="alert"></p><button class="btn lime">Create profile</button></form></div>`;
FORMS.signup = async f => { await Store.signUp(values(f)); toast('Profile created and waiting for review'); go('dashboard'); };

PAGES.dashboard = () => needBiz(async b => {
  const jobs = await Store.myJobs(), sum = k => jobs.reduce((n, j) => n + j[k], 0);
  const state = j => j.status === 'removed' ? '<span class="tag">Removed after a report</span>' : j.status === 'paused' ? '<span class="tag">Paused</span>' : j.live ? '<span class="tag ok">Live</span>' : '<span class="tag dash">Waiting for review</span>';
  return `<div class="wrap sec"><div class="row split" style="margin-bottom:24px"><div><h1 tabindex="-1" style="margin-bottom:10px">${esc(b.name)}</h1><div class="tags">${b.status === 'pending' ? '<span class="tag dash">Pending review</span>' : verified(b)}${sampleTag(b)}</div></div>
    <div class="row"><a class="btn lime" href="#post">Post a job</a><a class="btn" href="#profile">Business profile</a><button class="btn plain" data-act="logout">Sign out</button></div></div>
  ${b.status === 'pending' ? note(`Your business is waiting for review. You can write jobs now, and they’ll go live once you’re approved.${CONFIG.isDemo ? ' In this demo, you can approve it yourself at the <a href="#review">review desk</a>.' : ''}`) : b.status === 'declined' ? note('This business wasn’t approved, so its jobs aren’t shown to teens. Contact us if you think that’s a mistake.', 'flag') : ''}
  <div class="nums"><div><b>${jobs.filter(j => j.live).length}</b><span>Live jobs</span></div><div><b>${sum('applicants')}</b><span>Applicants</span></div><div><b>${sum('fresh')}</b><span>Waiting for your answer</span></div></div>
  <h2>Your jobs</h2>${jobs.length ? `<div class="stackv">${jobs.map(j => `<article class="card"><div class="row split"><div><h3 style="margin:0 0 4px">${esc(j.title)}</h3><span class="mute">${pay(j)} an hour, age ${j.minAge}+, ${esc(sched(j.schedule))}</span></div>${state(j)}</div>
    <div class="row" style="margin-top:18px"><a class="btn sm ${j.fresh ? 'lime' : ''}" href="#applicants-${esc(j.id)}">${plural(j.applicants, 'applicant')}</a>${j.status === 'removed' ? '' : `<a class="btn sm" href="#edit-${esc(j.id)}">Edit</a><button class="btn sm" data-act="pause" data-id="${esc(j.id)}" data-to="${j.status === 'paused' ? 'open' : 'paused'}">${j.status === 'paused' ? 'Resume' : 'Pause'}</button>`}${j.applicants ? '' : `<button class="btn plain bad sm" data-act="deljob" data-id="${esc(j.id)}">Delete</button>`}</div></article>`).join('')}</div>` : empty('doc', 'No jobs yet', 'Write your first one. It takes about three minutes.', '<a class="btn lime" href="#post">Post a job</a>')}</div>`;
});
ACTIONS.pause = async b => { await Store.setJobStatus(b.dataset.id, b.dataset.to); await render(true); toast(b.dataset.to === 'paused' ? 'Job paused. Teens can’t see it.' : 'Job resumed'); };
ACTIONS.deljob = async b => { if (await ask('Delete this job?', 'It will be gone for good. To hide it for a while, pause it instead.', 'Delete job')) { try { await Store.deleteJob(b.dataset.id); await render(true); toast('Job deleted'); } catch (e) { toast(e.message); } } };

const jobForm = (j, id = '') => ({ html: `<div class="wrap sec narrow">${back('dashboard', 'Dashboard')}<h1 tabindex="-1">${id ? 'Edit job' : 'Post a job'}</h1><form data-form="job" data-id="${esc(id)}">
  ${field('title', 'Job title', { req: 1, value: j.title, max: 60, hint: 'Keep it plain, like “Weekend cashier”.' })}
  ${field('type', 'Type of work', { req: 1, options: [['', 'Choose one'], ...Object.entries(TYPES)], value: j.type })}
  <fieldset><legend>Does the job include any of these?</legend>${Object.entries(HAZARDS).map(([k, t]) => `<label class="check"><input type="checkbox" name="hazards" value="${k}" ${(j.hazards || []).includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}<p class="hint" id="hz" aria-live="polite"></p></fieldset>
  <fieldset id="agef"><legend>Minimum age</legend>${picks('minAge', [[16, '16'], [17, '17'], [18, '18']], [j.minAge || 16], 'radio')}</fieldset>
  <div class="two">${field('payMin', 'Starting pay per hour ($)', { req: 1, type: 'number', min: CONFIG.minWage, max: 100, value: j.payMin })}${field('payMax', 'Highest pay per hour ($)', { req: 1, type: 'number', min: CONFIG.minWage, max: 100, value: j.payMax })}</div>
  <fieldset><legend>Schedule</legend>${picks('schedule', Object.entries(SCHEDULES), j.schedule)}</fieldset>
  ${field('hours', 'Hours', { req: 1, value: j.hours, max: 60, hint: 'Example: 10 to 12 hours a week' })}
  ${field('desc', 'Short description', { req: 1, area: 1, value: j.desc, max: 500, hint: 'Say if you’ll train someone new. Many teens skip jobs that don’t mention it.' })}
  ${field('tasks', 'What they’ll do', { req: 1, area: 1, value: (j.tasks || []).join('\n'), max: 600, hint: 'One per line' })}
  ${field('needs', 'What you’re looking for', { req: 1, area: 1, value: (j.needs || []).join('\n'), max: 600, hint: 'One per line' })}
  <p class="err" role="alert"></p><div class="row"><button class="btn lime">${id ? 'Save changes' : 'Post job'}</button><a class="btn" href="#dashboard">Cancel</a></div></form></div>`,
  after() { const f = $('form[data-form=job]'), sync = () => { const h = all(f, 'hazards').length; $('#hz').textContent = h ? 'This job is set to 18+, because this work is generally off limits under 18.' : ''; $$('[name=minAge]', f).forEach(r => { if (h) r.checked = r.value === '18'; r.disabled = h && r.value !== '18'; }); }; f.addEventListener('change', sync); sync(); } });
PAGES.post = () => needBiz(async () => jobForm({}));
PAGES.edit = id => needBiz(async () => { const j = (await Store.myJobs()).find(x => x.id === id && x.status !== 'removed'); return j ? jobForm(j, id) : PAGES.dashboard(); });
FORMS.job = async f => {
  const v = values(f), lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
  try { await Store.saveJob({ title: v.title, type: v.type, hazards: all(f, 'hazards'), minAge: +v.minAge, payMin: +v.payMin, payMax: +v.payMax, schedule: all(f, 'schedule'), hours: v.hours, desc: v.desc, tasks: lines(v.tasks), needs: lines(v.needs) }, f.dataset.id); } catch (e) { return showErr(f, e.message); }
  const b = await Store.me(); toast(f.dataset.id ? 'Changes saved' : b.status === 'verified' ? 'Your job is live' : 'Job saved. It goes live after review.'); go('dashboard');
};

PAGES.applicants = id => needBiz(async () => {
  const j = (await Store.myJobs()).find(x => x.id === id); if (!j) return PAGES.dashboard();
  const list = await Store.applicants(id);
  return `<div class="wrap sec">${back('dashboard', 'Dashboard')}<h1 tabindex="-1">Applicants: ${esc(j.title)}</h1>${note('To protect teens, last names and contact details appear only after you mark someone as interested. Choose only people you plan to contact.')}
  ${list.length ? `<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr))">${list.map(a => `<article class="card"><div class="row split"><h3 style="margin:0">${esc(a.firstName)} ${esc(a.lastName || '')}, ${a.age}</h3><div class="tags">${statusTag(a.status)}${sampleTag(a)}</div></div><p class="mute">Applied ${ago(a.date)}. Free: ${esc(sched(a.availability))}.</p><p>${esc(a.why)}</p>
    ${a.age < 18 && a.guardianOk ? `<p class="small row" style="flex-wrap:nowrap">${icon('check')}Says a parent or guardian knows about this application</p>` : ''}
    ${a.status === 'interested' ? `<div class="note"><div>${icon('chat')}</div><p><b>${esc(a.email)}</b>${a.phone ? `<br>${esc(a.phone)}` : ''}</p></div>` : ''}
    <div class="row">${a.status === 'interested' ? '' : `<button class="btn lime sm" data-act="answerapp" data-id="${esc(a.id)}" data-s="interested">I’m interested</button>`}${a.status === 'declined' ? '' : `<button class="btn sm" data-act="answerapp" data-id="${esc(a.id)}" data-s="declined">Not selected</button>`}</div></article>`).join('')}</div>` : empty('user', 'No applicants yet', 'They’ll show up here as soon as someone applies.')}</div>`;
});
ACTIONS.answerapp = async b => { await Store.setApplicantStatus(b.dataset.id, b.dataset.s); await render(true); toast(b.dataset.s === 'interested' ? 'Marked as interested. You can now see contact details.' : 'Marked as not selected'); };

PAGES.profile = () => needBiz(async b => `<div class="wrap sec narrow">${back('dashboard', 'Dashboard')}<h1 tabindex="-1">Business profile</h1><form data-form="profile">${bizFields(b)}<p class="err" role="alert"></p><button class="btn lime">Save profile</button></form></div>`);
FORMS.profile = async f => { await Store.updateProfile(values(f)); toast('Profile saved'); go('dashboard'); };

/* Review desk */
PAGES.review = async () => {
  const { pending, reports } = await Store.reviewQueue();
  return `<div class="wrap sec"><h1 tabindex="-1">Review desk</h1><p class="lead">Where Jobly staff check new businesses and reported jobs.</p>${CONFIG.isDemo ? note('This page is open to anyone in the demo.', 'flag') : ''}
  <h2>New businesses</h2>${pending.length ? `<div class="stackv">${pending.map(b => `<article class="card"><h3>${esc(b.name)}</h3><p class="mute">${esc(b.kind)}, ${esc(b.area)}, ${esc(b.email)}</p><p>${esc(b.about)}</p><p><b>Jobs waiting:</b> ${b.jobs.length ? b.jobs.map(j => `${esc(j.title)} (${pay(j)}, age ${j.minAge}+)`).join('; ') : 'none yet'}</p><div class="row"><button class="btn lime sm" data-act="revbiz" data-id="${esc(b.id)}" data-ok="1">Approve</button><button class="btn sm" data-act="revbiz" data-id="${esc(b.id)}">Decline</button></div></article>`).join('')}</div>` : empty('shield', 'Nothing to review', 'New businesses appear here after they sign up.')}
  <h2 style="margin-top:48px">Reported jobs</h2>${reports.length ? `<div class="stackv">${reports.map(r => `<article class="card"><h3>${r.job ? `${esc(r.job.title)}, ${esc(r.job.business.name)}` : 'Deleted job'}</h3><p><b>${esc(r.reason)}</b>${r.note ? `<br>${esc(r.note)}` : ''}</p><p class="mute small">Reported ${ago(r.date)}</p><div class="row"><button class="btn bad sm" data-act="revrep" data-id="${esc(r.id)}" data-rm="1">Remove job</button><button class="btn sm" data-act="revrep" data-id="${esc(r.id)}">Keep job</button></div></article>`).join('')}</div>` : empty('flag', 'No reports', 'Jobs that teens report appear here.')}</div>`;
};
ACTIONS.revbiz = async b => { await Store.reviewBusiness(b.dataset.id, !!b.dataset.ok); await render(true); toast(b.dataset.ok ? 'Approved. Their open jobs are live.' : 'Business declined'); };
ACTIONS.revrep = async b => { await Store.closeReport(b.dataset.id, !!b.dataset.rm); await render(true); toast(b.dataset.rm ? 'Job removed from the board' : 'Report closed'); };
