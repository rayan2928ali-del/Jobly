// The game's businesses, jobs and applicants. All of them are fictional.
window.SEED = (() => {
  const b = (id, name, kind, area, about) => ({ id, name, kind, area, about, email: id + '@sacramento.example', status: 'verified', sample: true });
  const businesses = [
    b('beanstalk', 'Beanstalk Coffee', 'Café', 'Downtown', 'A busy corner café with a small, friendly crew. We train every new barista from zero.'),
    b('scoops', 'Double Scoop', 'Ice cream shop', 'Midtown', 'Homemade ice cream by the river. Lines get long in summer, and the team keeps it fun.'),
    b('greenbasket', 'Green Basket Market', 'Grocery store', 'Natomas', 'A neighborhood grocery store where a lot of people work their first job.'),
    b('pageturner', 'Page Turner Books', 'Bookstore', 'Downtown', 'New and used books, story time on Saturdays, and one very sleepy shop cat.'),
    b('sunnyside', 'Sunnyside Day Camp', 'Summer camp', 'East Sacramento', 'Outdoor day camp for ages 5 to 11, with swimming, crafts and games.'),
    b('happytails', 'Happy Tails Pet Care', 'Pet care', 'Land Park', 'Daycare and boarding for dogs, plus a quiet room for cats.'),
    b('rootsandco', 'Roots & Co. Garden Center', 'Garden center', 'Land Park', 'Plants, soil and advice for home gardeners.'),
    b('brightpath', 'Bright Path Tutoring', 'Tutoring', 'Natomas', 'After-school homework help for elementary and middle school students.'),
    b('starlight', 'Starlight Cinema', 'Movie theater', 'Midtown', 'Four screens, fresh popcorn and free movies for staff.'),
    b('mapletech', 'Corner Computer Repair', 'Tech shop', 'Downtown', 'We fix laptops and phones, and explain things in plain words.'),
    b('tablefour', 'Table Four Kitchen', 'Restaurant', 'East Sacramento', 'A family restaurant known for weekend brunch.'),
    b('gather', 'Gather Events', 'Event company', 'Midtown', 'We set up birthdays, school events and community fairs.')
  ];
  let n = 0;
  const j = (biz, title, type, minAge, payMin, payMax, schedule, hours, days, desc, tasks, needs, hazards = []) =>
    ({ id: 'j' + (++n), biz, title, type, minAge, payMin, payMax, schedule, hours, daysAgo: days, desc, tasks, needs, hazards, status: 'open', sample: true });
  const jobs = [
    j('beanstalk', 'Barista trainee', 'food', 16, 18.5, 20.5, ['after', 'weekends'], '10 to 15 hours a week', 1, 'Learn to make coffee, take orders and keep the counter moving. No experience needed.', ['Take orders and handle the register', 'Make hot and iced drinks', 'Keep tables and the counter clean'], ['Friendly with customers', 'Free at least one weekend morning']),
    j('scoops', 'Ice cream scooper', 'food', 16, 17.5, 18.5, ['evenings', 'weekends', 'summer'], '8 to 20 hours a week', 2, 'Scoop, smile and keep the line moving. Good for someone with a lot of energy.', ['Serve cones, cups and shakes', 'Restock toppings and napkins', 'Help close up the shop'], ['Fine with being on your feet', 'Able to work some evenings']),
    j('greenbasket', 'Grocery bagger', 'retail', 16, 18, 19.5, ['after', 'weekends'], '12 hours a week', 3, 'Bag groceries, bring in carts and help shoppers find what they need.', ['Bag groceries with care', 'Bring in carts', 'Help shoppers to their cars'], ['Polite and on time', 'Able to lift about 25 pounds']),
    j('greenbasket', 'Cashier', 'retail', 17, 19.5, 21, ['evenings', 'weekends'], '15 hours a week', 6, 'Run a register, answer questions and help the front of the store run well.', ['Scan items and take payments', 'Count your drawer', 'Solve small problems for shoppers'], ['Comfortable with basic math', 'Patient when it gets busy']),
    j('pageturner', 'Bookstore helper', 'retail', 16, 17.5, 19, ['after', 'weekends'], '8 hours a week', 4, 'Shelve books, help customers and set up for Saturday story time.', ['Shelve and tidy books', 'Wrap gifts', 'Set up story time chairs'], ['Likes books', 'Organized']),
    j('sunnyside', 'Junior camp counselor', 'kids', 16, 18.5, 20, ['summer'], '30 hours a week, June to August', 5, 'Lead a group of campers with a senior counselor. Training week is paid.', ['Lead games and crafts', 'Keep your group safe and together', 'Cheer on shy kids'], ['Enjoys being with kids', 'Can attend a paid training week']),
    j('sunnyside', 'Lifeguard', 'kids', 16, 21.5, 23.5, ['summer'], '25 hours a week, June to August', 8, 'Watch the camp pool and help with swim time. You need a current lifeguard certificate before the first day.', ['Watch swimmers at all times', 'Check the pool area each morning', 'Help with swim games'], ['Current lifeguard and CPR certificate', 'Strong swimmer']),
    j('happytails', 'Dog daycare helper', 'animals', 16, 18.5, 19.5, ['after', 'weekends'], '10 hours a week', 2, 'Feed, play with and clean up after a group of very happy dogs.', ['Refill water and food', 'Run supervised playtime', 'Clean kennels and toys'], ['Calm around dogs of all sizes', 'Does not mind a mess']),
    j('happytails', 'Front desk assistant', 'animals', 17, 19.5, 20.5, ['evenings', 'weekends'], '12 hours a week', 9, 'Check pets in and out, answer the phone and keep the schedule straight.', ['Greet pet owners', 'Answer calls and messages', 'Update the booking calendar'], ['Clear on the phone', 'Good with details']),
    j('rootsandco', 'Garden center helper', 'outdoors', 16, 18.5, 20, ['weekends', 'summer'], '10 to 25 hours a week', 3, 'Water plants, stock shelves and help customers load up. Hand tools only.', ['Water and tidy plants', 'Stock soil and pots', 'Carry items for customers'], ['Likes being outside', 'Able to lift about 30 pounds']),
    j('rootsandco', 'Plant sale cashier', 'outdoors', 17, 19.5, 20.5, ['weekends'], '8 hours a week', 11, 'Run the outdoor checkout on our busiest days.', ['Take payments', 'Answer simple plant questions', 'Keep the checkout stocked'], ['Comfortable with basic math', 'Free on Saturdays']),
    j('brightpath', 'Homework helper', 'tutoring', 16, 20.5, 22.5, ['after'], '6 hours a week', 1, 'Help students in grades 3 to 6 with reading and math. A lead tutor is always in the room.', ['Work with two or three students at a time', 'Explain things in a new way', 'Write a short note after each session'], ['Solid reading and math skills', 'Patient and encouraging']),
    j('brightpath', 'Algebra tutor', 'tutoring', 17, 22.5, 25.5, ['after', 'evenings'], '6 to 8 hours a week', 7, 'Tutor middle school students in pre-algebra and algebra at our center.', ['Tutor one or two students at a time', 'Plan simple practice problems', 'Track progress'], ['B or better in Algebra 2', 'Explains things clearly']),
    j('starlight', 'Movie theater crew', 'events', 16, 18, 19, ['evenings', 'weekends'], '12 hours a week', 4, 'Sell tickets, make popcorn and help guests find their seats.', ['Serve snacks and drinks', 'Check tickets', 'Clean theaters between shows'], ['Friendly and reliable', 'Free some weekend evenings']),
    j('mapletech', 'Tech shop assistant', 'office', 17, 20, 21.5, ['after', 'weekends'], '10 hours a week', 5, 'Check in repairs, help customers back up files and learn basic fixes.', ['Log repairs', 'Help with simple setup questions', 'Keep the workbench tidy'], ['Curious about how things work', 'Careful with other people’s devices']),
    j('mapletech', 'Social media helper', 'office', 16, 19.5, 20.5, ['after'], '5 hours a week', 10, 'Take photos, write short posts and plan the week with the owner.', ['Take and edit photos', 'Write two or three posts a week', 'Note which posts do well'], ['Clear writer', 'Can share two sample posts']),
    j('tablefour', 'Host', 'food', 16, 18.5, 19.5, ['weekends', 'evenings'], '10 hours a week', 2, 'Welcome guests, manage the wait list and keep brunch calm.', ['Greet and seat guests', 'Manage the wait list', 'Keep menus clean'], ['Cheerful under pressure', 'Free on Sunday mornings']),
    j('tablefour', 'Delivery driver', 'food', 18, 20.5, 22.5, ['evenings', 'weekends'], '15 hours a week', 6, 'Deliver orders around town in the restaurant’s car.', ['Pack and check orders', 'Deliver on time', 'Keep the car clean'], ['Valid license and clean driving record', 'Age 18 or older'], ['driving']),
    j('gather', 'Event setup crew', 'events', 18, 21.5, 23.5, ['weekends'], '8 to 12 hours a week', 3, 'Load the van, set up tents and tables, and take everything down again.', ['Set up tables, chairs and tents', 'Load and unload the van', 'Use a pallet lift after training'], ['Able to lift about 40 pounds', 'Age 18 or older'], ['forklift']),
    j('gather', 'Face painting assistant', 'events', 16, 18.5, 20.5, ['weekends', 'summer'], '4 to 8 hours a week', 12, 'Help our lead artist at birthdays and fairs, and learn simple designs.', ['Set up the paint table', 'Keep the line happy', 'Paint simple designs after training'], ['Good with little kids', 'Steady hand'])
  ];
  const applications = [
    { id: 'a1', jobId: 'j1', firstName: 'Riley', lastName: 'Novak', age: 16, email: 'riley.novak@mail.example', phone: '555-0142', availability: ['after', 'weekends'], why: 'I help run the snack stand at school games, and I like making a long line feel short. I would love to learn how to make real coffee.', guardianOk: true, status: 'applied', daysAgo: 1, sample: true },
    { id: 'a2', jobId: 'j1', firstName: 'Jordan', lastName: 'Ellis', age: 17, email: 'jordan.ellis@mail.example', phone: '555-0178', availability: ['weekends'], why: 'I am free every Saturday and Sunday morning, and I am already an early riser because of swim practice.', guardianOk: true, status: 'applied', daysAgo: 2, sample: true },
    { id: 'a3', jobId: 'j1', firstName: 'Casey', lastName: 'Moreno', age: 18, email: 'casey.moreno@mail.example', phone: '555-0115', availability: ['after', 'evenings', 'weekends'], why: 'I have volunteered at the library desk for a year, so I am used to helping people who are in a hurry.', guardianOk: false, status: 'interested', daysAgo: 4, sample: true }
  ];
  return { businesses, jobs, applications };
})();

window.QUIZ = [
  { q: 'It’s Saturday. What sounds best?', a: [['Being outside all day', { outdoors: 2, animals: 1, kids: 1 }], ['Going somewhere busy with friends', { events: 2, food: 1 }], ['Making or fixing something', { office: 2, food: 1 }], ['A quiet place and a good book', { tutoring: 1, retail: 2 }]] },
  { q: 'Who would you most like to spend a shift with?', a: [['Little kids', { kids: 3, tutoring: 1 }], ['Animals', { animals: 3 }], ['Lots of different customers', { food: 2, retail: 2, events: 1 }], ['A small team, or just me', { office: 2, outdoors: 1 }]] },
  { q: 'What do friends ask you for help with?', a: [['Homework', { tutoring: 3 }], ['Their phone or laptop', { office: 3 }], ['Planning something fun', { events: 3, kids: 1 }], ['Picking what to buy or eat', { retail: 2, food: 2 }]] },
  { q: 'How do you feel about moving around?', a: [['I can’t sit still', { outdoors: 2, food: 1, kids: 1 }], ['A bit of both is good', { retail: 2, animals: 1, events: 1 }], ['I’d rather sit and focus', { tutoring: 2, office: 2 }]] },
  { q: 'A line of people is waiting. You…', a: [['Get faster and have fun with it', { food: 3, events: 1 }], ['Stay calm and take one at a time', { retail: 2, tutoring: 1 }], ['Tell jokes so nobody minds', { events: 2, kids: 2 }], ['Would rather be in the back', { animals: 2, office: 1, outdoors: 1 }]] }
];

window.INTERVIEW = [
  { q: 'Tell me about yourself.', tip: 'Keep it to three sentences: your grade, something you like doing, and why you want this job.', ex: 'I’m a junior and I run track. I like being busy and around people, and my friends say I’m the one who keeps things organized. I’d like a job where I can learn how a café works.' },
  { q: 'Why do you want to work here?', tip: 'Name one real thing about the business. Visit first or look at its Jobly profile.', ex: 'I come in on Saturdays, and the staff always remember people’s names. I’d like to be part of a team like that.' },
  { q: 'You don’t have job experience. Why should we hire you?', tip: 'School, sports, chores, babysitting and volunteering all count. Give one example.', ex: 'I haven’t had a job yet, but I’ve watched my two cousins every Wednesday for a year and I’ve never been late.' },
  { q: 'Tell me about a time you solved a problem.', tip: 'Say what was going on, what you did, and how it turned out.', ex: 'Our group project lost a member the week it was due. I split up their part and set a quick check-in each night. We finished on time.' },
  { q: 'What would you do if a customer was upset?', tip: 'Listen, say sorry, try to fix it, and get a manager if you can’t.', ex: 'I’d let them explain, say sorry that it happened, and fix what I can. If I couldn’t fix it, I’d get a manager.' },
  { q: 'When can you work?', tip: 'Be honest about school, sports and rides. Bring your schedule written down.', ex: 'I’m free after 4 on Mondays and Wednesdays, and any time on Saturday. I have practice on the other days.' },
  { q: 'Do you have any questions for us?', tip: 'Always ask at least one.', ex: 'What does a first week look like for someone new?' }
];

window.CHECKLIST = [
  { t: 'Before you apply', items: [['talk', 'Talk with a parent or guardian', 'Agree on hours, rides and how work fits with school.'], ['email', 'Set up a simple email address', 'Your name works best. Check it every day.'], ['resume', 'Make a one-page resume', 'The resume builder here does the layout for you.'], ['refs', 'Ask one or two adults to be a reference', 'A teacher, coach or neighbor. Not a family member.']] },
  { t: 'Before your first day', items: [['permit', 'Find out if you need a work permit', 'California asks for one if you’re under 18 and still in high school. Your school office has the form.'], ['id', 'Find your ID and Social Security card', 'Your employer checks these after you’re hired. Don’t share them when you apply.'], ['bank', 'Open a bank account', 'Many employers pay by direct deposit. Under 18, you may need an adult on the account.'], ['ride', 'Plan your ride there and back', 'Do a practice trip, and have a backup.'], ['wear', 'Ask what to wear', 'Closed-toe shoes are a safe guess for most jobs.']] },
  { t: 'Your first week', items: [['tax', 'Fill in your W-4 and I-9 forms', 'These are normal for US jobs. Ask an adult if a question is confusing.'], ['hours', 'Write down the hours you work', 'Compare them with your first pay stub.'], ['rights', 'Know that you can say no', 'You can refuse unsafe work, and you should be paid for training time.'], ['ask', 'Ask questions', 'Everyone expects it. Asking early beats guessing.']] }
];

// What businesses write back. {name}, {job} and {times} are filled in.
window.REPLIES = {
  yes: [
    'Hi {name}, thanks for applying! We liked your answer and want to meet you. We’ll call to set up a time.',
    'Hi {name}, you sound like a great fit for the {job} job. Keep an eye on your phone. We’ll be in touch about an interview.',
    '{name}, your application stood out. Come ready to tell us more about what you wrote!'
  ],
  no: [
    'Hi {name}, thanks for applying. We had a lot of good applicants and chose someone else this time. Please try us again.',
    'Hi {name}, it was a close call, but we filled the {job} spot with someone else. We hope you’ll keep looking.'
  ],
  short: 'Hi {name}, thanks for your interest. We couldn’t tell much from your answer. Next time, tell us about something you’ve done.',
  schedule: 'Hi {name}, thanks for applying. We need someone who can work {times}, and that didn’t match the times you gave.',
  closed: 'Hi {name}, thanks for applying. We’re not filling the {job} job anymore.'
};

window.FAQ = [
  { k: 'cost free pay fee money charge', q: 'Is Jobly free?', a: 'Yes. Finding jobs, applying and all the practice tools are free. Jobly Plus is optional and adds video lessons. A real job never asks you to pay to apply or to start.' },
  { k: 'account login password profile register', q: 'Do I need an account?', a: 'No, you can look and apply without one. A free account picks jobs for you and keeps your resume, saved jobs and applications on one page.' },
  { k: 'age old young 14 15 16 17 18 years', q: 'How old do I have to be?', a: 'Jobly is for ages 16 to 18. Each job shows its minimum age, and the age filter hides jobs you’re too young for.' },
  { k: 'experience resume never worked first', q: 'What if I have no experience?', a: 'That’s fine. Most jobs here are open to first-timers. School, sports, chores and volunteering all count, and the resume builder helps you write them up.' },
  { k: 'permit papers working form documents', q: 'Do I need a work permit?', a: 'In California, yes, if you’re under 18 and haven’t finished high school. Your school issues it, usually after you have a job offer. Ask the school office for the form.' },
  { k: 'hours late night school limit schedule', q: 'How many hours can I work?', a: 'California limits work hours at 16 and 17, and the limits are tighter while school is in session. Your school can set lower limits on your work permit, so ask the school office before you agree to a schedule.' },
  { k: 'parent guardian mom dad permission', q: 'Does my parent or guardian need to know?', a: 'If you’re under 18, yes. You confirm that a parent or guardian knows you’re applying before you send an application.' },
  { k: 'see employer information private details phone email privacy', q: 'What do employers see about me?', a: 'First name, age, when you’re free and your answer to the question. Your last name, email and phone show only after an employer marks that they’re interested.' },
  { k: 'status applied interested selected hear back tracker application', q: 'What do the application statuses mean?', a: '“Applied” means it was sent. “Employer is interested” means they can now see how to contact you. “Not selected” means they went with someone else this time.' },
  { k: 'scam safe report unsafe fake weird', q: 'How do I know a job is safe?', a: 'Businesses are reviewed before their jobs appear. If something feels off, use “Report this job” on the listing, and tell an adult you trust.' },
  { k: 'business post employer hire job list hiring', q: 'How does a business post a job?', a: 'Go to For employers and create a profile. You can write jobs right away. They appear on the board once your business has been reviewed.' }
];
