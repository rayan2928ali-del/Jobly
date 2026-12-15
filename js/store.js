// The ONLY file that reads or writes data. Today it uses this browser's localStorage.
// To go live, keep these method names and replace each body with a call to your database.
// Every method is async already, so no page needs to change. See README.md.
window.Store = (() => {
  const KEY = 'jobly.v1';
  const DAY = 864e5;
  let db;

  const fresh = () => {
    const at = d => Date.now() - d * DAY;
    const s = JSON.parse(JSON.stringify(SEED));
    s.jobs.forEach(j => { j.posted = at(j.daysAgo); delete j.daysAgo; });
    s.applications.forEach(a => { a.date = at(a.daysAgo); delete a.daysAgo; });
    return { ...s, reports: [], saved: [], mine: [], session: null, prefs: {} };
  };
  try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!db || !db.jobs) db = fresh();
  // Give saves made before the game version the characters' new names and emails.
  SEED.applications.forEach(s => { const a = db.applications.find(x => x.id === s.id); if (a && a.lastName === 'Sample') { a.lastName = s.lastName; a.email = s.email; } });
  SEED.businesses.forEach(s => { const b = db.businesses.find(x => x.id === s.id); if (b && b.email.endsWith('@sample.example')) b.email = s.email; });
  // Older saves get the Sacramento areas and pay for the built-in businesses and jobs.
  if (db.place !== 'sacramento') {
    SEED.businesses.forEach(s => { const b = db.businesses.find(x => x.id === s.id); if (b) { b.area = s.area; b.email = s.email; } });
    SEED.jobs.forEach(s => { const j = db.jobs.find(x => x.id === s.id); if (j) { j.payMin = s.payMin; j.payMax = s.payMax; } });
    if (db.teen) db.teen.area = '';
    if (db.prefs.filters) db.prefs.filters.pay = '';
    db.place = 'sacramento';
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
  const copy = x => x == null ? x : JSON.parse(JSON.stringify(x));
  const id = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  const biz = i => db.businesses.find(b => b.id === i);
  const job = i => db.jobs.find(j => j.id === i);
  const full = j => j && copy({ ...j, business: biz(j.biz) });
  const live = j => j.status === 'open' && biz(j.biz).status === 'verified';

  // Employers only get contact details after marking interest. In a real version
  // the SERVER must apply this rule, so hidden details never reach the browser.
  const masked = a => {
    const c = copy(a);
    if (a.status !== 'interested') { delete c.lastName; delete c.email; delete c.phone; }
    return c;
  };
  const own = jobId => {
    const j = job(jobId);
    if (!j || j.biz !== db.session) throw new Error('This job belongs to another business.');
    return j;
  };

  const replyTime = () => { const r = CONFIG.replies; return Date.now() + (r.minSeconds + Math.random() * (r.maxSeconds - r.minSeconds)) * 1000; };
  // Decides one answer. Fitting the schedule matters most, then how much the applicant wrote.
  const decide = (a, j) => {
    const any = l => l[Math.floor(Math.random() * l.length)], words = a.why.split(/\s+/).filter(Boolean).length;
    if (!live(j)) return ['declined', REPLIES.closed];
    if (!j.schedule.some(s => a.availability.includes(s))) return ['declined', REPLIES.schedule];
    const chance = CONFIG.replies.yesChance + (words < 8 ? -.4 : words >= 25 ? .2 : 0);
    return Math.random() < chance ? ['interested', any(REPLIES.yes)] : ['declined', words < 8 ? REPLIES.short : any(REPLIES.no)];
  };

  return {
    // Answers every application whose wait is over and returns them. app.js calls this every few seconds.
    async processReplies() {
      if (!CONFIG.replies.on) return [];
      const done = [];
      db.applications.forEach(a => {
        const j = job(a.jobId); if (a.status !== 'applied' || !db.mine.includes(a.id) || !j || !biz(j.biz).sample) return;
        if (!a.replyAt) a.replyAt = replyTime();
        if (a.replyAt > Date.now()) return;
        const [status, text] = decide(a, j);
        a.status = status;
        a.reply = text.replace('{name}', () => a.firstName).replace('{job}', () => j.title.toLowerCase()).replace('{times}', () => j.schedule.map(s => SCHEDULES[s].toLowerCase()).join(' or '));
        db.unseen = [...(db.unseen || []), a.id]; done.push({ ...copy(a), job: full(j) });
      });
      save();
      return done;
    },
    async unseen() { return (db.unseen || []).filter(i => db.mine.includes(i)); },
    async markSeen() { db.unseen = []; save(); },

    // Jobs, as teens see them
    async listJobs() { return db.jobs.filter(live).map(full); },
    async getJob(i) { const j = job(i); return j && (live(j) || j.biz === db.session || db.mine.some(m => db.applications.find(a => a.id === m && a.jobId === i))) ? { ...full(j), live: live(j) } : null; },

    // Saved jobs and personal settings
    async saved() { return [...db.saved]; },
    async toggleSaved(i) { const on = !db.saved.includes(i); db.saved = on ? [...db.saved, i] : db.saved.filter(x => x !== i); save(); return on; },
    async pref(k, fallback = null) { return k in db.prefs ? copy(db.prefs[k]) : fallback; },
    async setPref(k, v) { db.prefs[k] = v; save(); },

    // Applications
    async apply(jobId, d) {
      const j = job(jobId);
      if (!j || !live(j)) throw new Error('This job is no longer taking applications.');
      if (d.age < j.minAge) throw new Error('You need to be at least ' + j.minAge + ' for this job.');
      if (d.age < 18 && !d.guardianOk) throw new Error('Please confirm that a parent or guardian knows you’re applying.');
      if (db.applications.some(a => a.jobId === jobId && db.mine.includes(a.id))) throw new Error('You’ve already applied for this job.');
      const a = { ...d, id: id('a'), jobId, status: 'applied', date: Date.now(), replyAt: replyTime() };
      db.applications.push(a); db.mine.push(a.id); save();
      return copy(a);
    },
    async myApplications() { return db.applications.filter(a => db.mine.includes(a.id)).sort((x, y) => y.date - x.date).map(a => ({ ...copy(a), job: full(job(a.jobId)) })); },
    async withdraw(i) { if (!db.mine.includes(i)) return; db.applications = db.applications.filter(a => a.id !== i); db.mine = db.mine.filter(x => x !== i); save(); },

    // Teen accounts. In a real version, sign-in and passwords belong to your sign-in provider.
    async teen() { return db.teen && db.teenIn ? copy(db.teen) : null; },
    async savedTeen() { return copy(db.teen) || null; },
    async createTeen(d) { db.teen = { ...d, created: Date.now() }; db.teenIn = true; this.fillApply(d); },
    async updateTeen(d) { Object.assign(db.teen, d); this.fillApply(d); },
    fillApply({ firstName, lastName, age, email, availability }) { db.prefs.me = { ...db.prefs.me, firstName, lastName, age, email, availability }; save(); },
    async teenIn() { if (db.teen) { db.teenIn = true; save(); } },
    async teenOut() { db.teenIn = false; save(); },
    // Open jobs the teen is old enough for and hasn't applied to, best match first, with the reasons.
    async recommended() {
      const t = db.teen; if (!t || !db.teenIn) return [];
      const quiz = db.prefs.quizTypes || [], applied = db.applications.filter(a => db.mine.includes(a.id)).map(a => a.jobId);
      const list = db.jobs.filter(j => live(j) && j.minAge <= t.age && !applied.includes(j.id)).map(j => {
        const why = []; let n = 0;
        if (t.interests.includes(j.type)) { n += 4; why.push('You like ' + TYPES[j.type].toLowerCase()); } else if (quiz.includes(j.type)) { n += 3; why.push('Matches your quiz result'); }
        const typed = n > 0, times = j.schedule.filter(s => t.availability.includes(s));
        if (times.length) { n += 2 + times.length * .5; why.push(why.length ? 'fits your schedule' : 'Fits your schedule'); }
        if (t.area && biz(j.biz).area === t.area) { n += 1; why.push('close to you'); }
        return { job: full(j), n, why, times: times.length, typed };
      }).filter(x => x.times).sort((a, b) => b.n - a.n || b.job.posted - a.job.posted);
      const best = list.filter(x => x.typed);
      return best.length >= 3 ? best : [...best, ...list.filter(x => !x.typed).slice(0, 3 - best.length)];
    },

    // Jobly Plus, paid in game money. Charge the player's wallet in joinPlus and at each renewal.
    async plus() {
      const p = db.plus; if (!p) return { active: false };
      while (!p.canceled && p.until <= Date.now()) p.until += 30 * DAY;
      save();
      return { ...p, active: p.until > Date.now() };
    },
    async joinPlus() {
      const p = db.plus;
      if (p && p.until > Date.now()) p.canceled = false; else db.plus = { since: Date.now(), until: Date.now() + 30 * DAY, canceled: false };
      save();
    },
    async cancelPlus() { if (db.plus) { db.plus.canceled = true; save(); } },

    // Employers
    async me() { return copy(biz(db.session)) || null; },
    async accounts() { return copy(db.businesses.filter(b => !b.sample)); },
    async signUp(d) { const b = { ...d, id: id('b'), status: 'pending', created: Date.now() }; db.businesses.push(b); db.session = b.id; save(); return copy(b); },
    async logIn(i) { if (biz(i)) { db.session = i; save(); } },
    async logOut() { db.session = null; save(); },
    async updateProfile(d) { const { name, kind, area, about, email } = d; Object.assign(biz(db.session), { name, kind, area, about, email }); save(); },
    async myJobs() { return db.jobs.filter(j => j.biz === db.session).sort((a, b) => b.posted - a.posted).map(j => ({ ...full(j), live: live(j), applicants: db.applications.filter(a => a.jobId === j.id).length, fresh: db.applications.filter(a => a.jobId === j.id && a.status === 'applied').length })); },
    async saveJob(d, jobId) {
      if (!biz(db.session)) throw new Error('Please sign in as a business first.');
      if (d.payMin < CONFIG.minWage) throw new Error('Pay must be at least $' + CONFIG.minWage.toFixed(2) + ' an hour.');
      if (d.payMax < d.payMin) throw new Error('The highest pay can’t be lower than the starting pay.');
      if (!d.schedule.length) throw new Error('Choose at least one schedule.');
      if (d.hazards.length) d.minAge = 18;
      if (jobId) Object.assign(own(jobId), d);
      else db.jobs.push({ ...d, id: id('j'), biz: db.session, status: 'open', posted: Date.now(), sample: !!biz(db.session).sample });
      save();
    },
    async setJobStatus(i, s) { const j = own(i); if (j.status !== 'removed') { j.status = s; save(); } },
    async deleteJob(i) { own(i); if (db.applications.some(a => a.jobId === i)) throw new Error('This job has applicants, so pause it instead.'); db.jobs = db.jobs.filter(j => j.id !== i); db.saved = db.saved.filter(x => x !== i); save(); },
    async applicants(i) { own(i); return db.applications.filter(a => a.jobId === i).sort((x, y) => y.date - x.date).map(masked); },
    async setApplicantStatus(i, s) { const a = db.applications.find(x => x.id === i); own(a.jobId); a.status = s; delete a.reply; save(); },

    // Safety review. In a real version this must sit behind an admin login.
    async report(jobId, reason, note) { db.reports.push({ id: id('r'), jobId, reason, note, date: Date.now() }); save(); },
    async reviewQueue() {
      return {
        pending: copy(db.businesses.filter(b => b.status === 'pending')).map(b => ({ ...b, jobs: db.jobs.filter(j => j.biz === b.id).map(full) })),
        reports: copy(db.reports).map(r => ({ ...r, job: full(job(r.jobId)) }))
      };
    },
    async reviewBusiness(i, ok) { biz(i).status = ok ? 'verified' : 'declined'; save(); },
    async closeReport(i, remove) { const r = db.reports.find(x => x.id === i); if (remove && job(r.jobId)) job(r.jobId).status = 'removed'; db.reports = db.reports.filter(x => x.id !== i); save(); },

    async reset() { db = fresh(); save(); }
  };
})();
