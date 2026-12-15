// Settings for the Jobly site in the game. Every page reads from here.
window.CONFIG = {
  city: 'Sacramento',
  state: 'California',
  email: 'hello@jobly.example',         // .example addresses never reach a real inbox
  minWage: Date.now() < new Date(2027, 0, 1) ? 16.9 : 17.4, // California minimum wage for 2026 and 2027. Check it each January.
  areas: ['Downtown', 'Midtown', 'Natomas', 'Land Park', 'East Sacramento'],
  laborRulesUrl: 'https://www.dir.ca.gov/dlse/DLSE-CL.htm',
  federalRulesUrl: 'https://www.dol.gov/agencies/whd/child-labor',
  // How the game's businesses answer applications. Businesses that players create never answer on their own.
  replies: {
    on: true,
    minSeconds: 30,                     // Shortest wait for an answer
    maxSeconds: 90,                     // Longest wait
    yesChance: 0.65                     // Chance of a yes for a normal application. Fit moves it up or down.
  },
  gameNotice: true,                     // A small line in the footer and on the apply page saying this is a game. Keep it on anywhere the public can open the site. Set to false inside the game.
  plusPrice: 4,                         // Jobly Plus, in game money per month
  isDemo: false                         // true shows "demo" and "sample" labels, for sharing the site outside the game.
};

window.TYPES = {
  food: 'Food & drink', retail: 'Stores', kids: 'Kids & camps', animals: 'Animals',
  outdoors: 'Outdoors', tutoring: 'Tutoring', office: 'Office & tech', events: 'Events & fun'
};
window.SCHEDULES = { after: 'After school', evenings: 'Evenings', weekends: 'Weekends', summer: 'Summer' };

// Work that US federal rules generally keep off limits under 18, plus alcohol service,
// which Jobly keeps to 18+ everywhere. Ticking any of these makes a job 18+.
window.HAZARDS = {
  driving: 'Driving as part of the job',
  slicer: 'Meat slicers, dough mixers or other power-driven food machines',
  forklift: 'Forklifts, balers, compactors or power saws',
  heights: 'Roofing, demolition or digging trenches',
  alcohol: 'Serving or selling alcohol'
};
