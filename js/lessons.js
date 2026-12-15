// Video lessons. Each scene is [picture, heading, words on screen].
// To use your own footage, put an .mp4 in a "videos" folder and set video: 'videos/your-file.mp4' on a lesson.
// A lesson with no scenes and no video stays hidden, so "our story" lessons appear once you add your clips.
window.LESSONS = [
  { id: 'wear', title: 'What to wear', art: 'wear', free: true, about: 'Simple outfits that work for almost any first interview.', scenes: [
    ['wear', 'Go one step up', 'Find out what people wear at the job, then dress a little nicer than that.'],
    ['wear', 'An easy outfit', 'A plain collared shirt or neat top, clean pants without rips, and closed-toe shoes.'],
    ['avoid', 'Leave these at home', 'Wrinkled or ripped clothes, flip-flops and strong perfume or cologne.'],
    ['retail', 'You don’t need new clothes', 'Borrow from family or look in a thrift store. Clean and neat matters more than the brand.'],
    ['clock', 'Try it on the night before', 'Sit down in it, check for stains, and hang it up so it’s ready.']] },
  { id: 'prepare', title: 'The day before', art: 'pack', about: 'What to pack, look up and plan so the morning is easy.', scenes: [
    ['office', 'Look them up', 'Spend ten minutes learning what they do. Write down one thing you like about the place.'],
    ['pack', 'Pack your bag', 'Two copies of your resume, a pen, and the times you can work.'],
    ['phone', 'Save the details', 'Put the address, the time and the name of who you’re meeting in your phone.'],
    ['clock', 'Plan to be early', 'Aim to arrive ten minutes before. Check your ride tonight, and have a backup.'],
    ['talk', 'Say your answers out loud', 'Practice two or three questions with a friend or someone in your family.']] },
  { id: 'arrive', title: 'The first five minutes', art: 'food', about: 'How to walk in, say hello and settle your nerves.', scenes: [
    ['phone', 'Phone on silent', 'Put it in your bag before you walk in, not in your hand.'],
    ['food', 'Be kind to everyone', 'The person at the counter may be asked what they thought of you.'],
    ['talk', 'Say who you are', 'Try: “Hi, I’m Sam. I’m here for a four o’clock interview.” Then smile and wait.'],
    ['animals', 'Nervous is normal', 'Take one slow breath in and a longer one out. It’s fine to say you’re a little nervous.']] },
  { id: 'answers', title: 'Answers that work', art: 'talk', about: 'A simple way to answer when you have no experience.', scenes: [
    ['talk', 'Tell a short story', 'Say what was going on, what you did, and how it turned out.'],
    ['kids', 'Use your real life', 'Babysitting, sports, chores and school projects all count.'],
    ['tutoring', 'Not sure? Say so', 'Try: “I haven’t done that yet, but I learn quickly. Here’s an example.”'],
    ['talk', 'Pause before you talk', 'Taking a few seconds to think looks calm, not slow.'],
    ['events', 'Ask them something', 'Try: “What does a first week look like for someone new?”']] },
  { id: 'after', title: 'After the interview', art: 'phone', about: 'The thank-you message, the wait, and what to do with a no.', scenes: [
    ['phone', 'Say thank you that day', 'Two sentences is enough. Thank them, and mention one thing you talked about.'],
    ['clock', 'Give it a week', 'If you haven’t heard back, call or email once and ask politely.'],
    ['talk', 'If it’s a no', 'Thank them, and ask what you could do better next time.'],
    ['outdoors', 'Keep applying', 'Every interview makes the next one easier.']] },
  { id: 'firstday', title: 'Your first day', art: 'retail', about: 'How to start well and feel less lost.', scenes: [
    ['clock', 'Come early', 'Ten minutes gives you time to find the right door and the right person.'],
    ['pack', 'Bring what they asked for', 'Usually your ID and forms. Check their message the night before.'],
    ['office', 'Write things down', 'A small notebook saves you from asking the same thing twice.'],
    ['talk', 'Ask when you’re unsure', 'Everyone expects questions on day one. Guessing causes bigger problems.']] },

  // Your own stories. Film these, then fill in `video`.
  { id: 'ourstory', title: 'What worked for us', art: 'events', about: 'How we got our first jobs.', video: '' },
  { id: 'ourclothes', title: 'What we wore', art: 'wear', about: 'The outfits we wore to our interviews.', video: '' }
];
