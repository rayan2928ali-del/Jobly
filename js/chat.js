// Chat helper. It matches words to the prewritten answers in FAQ (data.js). It isn't AI.
const Chat = (() => {
  let open = false;
  const log = [{ html: 'Hi! I’m the Jobly helper. I have ready-made answers to common questions. What do you need?' }];
  const extra = [
    { k: 'video videos watch lesson wear clothes outfit plus subscribe subscription', a: 'The <a href="#plus">video lessons</a> cover what to wear, what to bring and what to say. The first one is free.' },
    { k: 'account sign login join register', a: 'You can <a href="#join">make a free account</a> to get jobs picked for you and keep your resume in one place.' },
    { k: 'interview practice questions nervous', a: 'Try <a href="#ready-interview">interview practice</a>. It has seven common questions, with tips and sample answers.' },
    { k: 'resume cv build write', a: 'The <a href="#ready-resume">resume builder</a> turns your answers into a clean one-page resume.' },
    { k: 'quiz match suit which kind', a: 'Take the <a href="#ready-quiz">job-match quiz</a>. It’s five questions.' },
    { k: 'find search board apply looking', a: 'Open <a href="#jobs">Find jobs</a> and set your age first. Then pick a job and choose Apply.' },
    { k: 'contact human person email help support', a: 'You can reach a person on the <a href="#contact">contact page</a>.' }
  ];
  const chips = ['How old do I have to be?', 'Do I need a work permit?', 'What do employers see about me?', 'How does a business post a job?'];
  const answer = t => {
    if (/\b(danger|threat\w*|abus\w*|harass\w*|touch\w*|assault\w*|scared|hurt|suicid\w*|kill)\b/i.test(t)) return 'I’m just a simple helper, so please reach a real person. If you’re in danger, call 911. In the US you can call or text 988 any time for support. Tell an adult you trust, and see <a href="#safety">how to stay safe</a>.';
    const exact = FAQ.find(f => f.q === t); if (exact) return exact.a;
    const words = t.toLowerCase().match(/[a-z0-9]+/g) || [];
    const best = [...extra, ...FAQ].map(f => ({ f, n: words.filter(w => w.length > 2 || /\d/.test(w)).filter(w => f.k.split(' ').some(k => k === w || k + 's' === w)).length })).sort((a, b) => b.n - a.n)[0];
    return best.n ? best.f.a : 'I don’t have an answer for that one. Try the <a href="#faq">FAQ</a> or <a href="#contact">contact us</a>.';
  };
  const draw = () => {
    $('#chat').innerHTML = open ? `<section class="panel" aria-label="Jobly helper"><header><b>Jobly helper</b><button class="icon" data-act="chat" aria-label="Close helper">${icon('x')}</button></header>
      <div class="log" aria-live="polite">${log.map(m => `<div class="msg ${m.me ? 'me' : ''}">${m.html}</div>`).join('')}${log.length < 2 ? `<div class="chips">${chips.map(c => `<button data-act="chip">${c}</button>`).join('')}</div>` : ''}</div>
      <form class="ask" data-form="chat"><input name="t" id="chat-t" aria-label="Your question" placeholder="Type a question" maxlength="200" autocomplete="off"><button class="btn lime sm" aria-label="Send">${icon('send')}</button></form></section>`
      : `<button class="fab" data-act="chat" aria-label="Open the Jobly helper">${icon('chat')}<span>Need help?</span></button>`;
    const l = $('#chat .log'); if (l) l.scrollTop = l.scrollHeight;
  };
  const say = t => { if (!t) return; log.push({ me: 1, html: esc(t) }, { html: answer(t) }); draw(); $('#chat-t').focus(); };
  ACTIONS.chat = () => { open = !open; draw(); $(open ? '#chat-t' : '.fab').focus(); };
  ACTIONS.chip = b => say(b.textContent);
  FORMS.chat = f => say(values(f).t);
  return { draw, close() { if (open) { open = false; draw(); } }, answer };
})();
