// The case file behind each piece of evidence. Edit the words here.
const Q = (text, by) => ({ text, by });
export const FILES = {
  subject: { no: '01', t: 'The subject', p: ['Shubh Wade. B.E. Information Technology, Mumbai University. Builds finance tools in public and shows the maths behind every number.', 'Known to be long on Python and short on sleep. Every string on this board ends here.'], l: [['Portfolio', 'https://www.shubhwade.me'], ['LinkedIn', 'https://www.linkedin.com/in/shubh-wade-79b4322ba'], ['GitHub', 'https://github.com/shubhwade']] },
  football: { no: '02', t: 'Airborne', p: ['Football. The witness swears nobody goes for a bicycle kick when a tap-in is available.', 'The photograph disagrees, and it keeps moving.'], l: [['See the full routine', 'https://github.com/shubhwade#activity']] },
  manga: { no: '03', t: 'Pass. Jump. Unlock.', p: ['One page, three obsessions: Kuroko’s Basketball, Haikyu!! and Blue Lock.', 'Panel one: the pass nobody sees coming. Panel two: the jump that is higher than it should be. Panel three: the door only a striker opens.', 'Same lesson each time. Find the one thing you can do that nobody else on the court is doing.'] },
  blacklist: { no: '04', t: 'The list', q: Q('Let’s call it the Blacklist; that sounds exciting.', 'Raymond Reddington, The Blacklist'), p: ['Thriller TV, exhibit one. A hat, a list of names, and one person who always knows more than they are saying.', 'Most names are still redacted. Number 10 was careless.'] },
  suit: { no: '05', t: 'The closer', q: Q('You want to lose small, I want to win big.', 'Harvey Specter, Suits'), p: ['Suits. Recovered from the scene: one navy jacket, one red tie, no signs of doubt.'] },
  smiley: { no: '06', t: 'He was here', q: Q('There’s no such thing as psychics.', 'Patrick Jane, The Mentalist'), p: ['The Mentalist. No powers, just somebody paying attention while everyone else is talking.', 'Works on suspects. Works on annual reports too.'] },
  joker: { no: '07', t: 'Calling card', q: Q('Why so serious?', 'The Joker, The Dark Knight'), p: ['Left at the scene, face up. The other half of this conversation is pinned on the right side of the board.'] },
  spot: { no: '08', t: 'The reserved seat', q: Q('I’m not crazy; my mother had me tested.', 'Sheldon Cooper, The Big Bang Theory'), p: ['The Big Bang Theory. One cushion is a different colour. Do not sit on it.', 'There is an atom on the desk. Try spinning it.'] },
  money: { no: '09', t: 'Motive', q: Q('Show me the money!', 'Jerry Maguire, 1996'), p: ['Every case needs a motive. This one is unusually honest.', 'Follow the string to see where it goes.'] },
  free: { no: '10', t: 'Statement of the Joker', q: Q('If you’re good at something, never do it for free.', 'The Joker, The Dark Knight'), p: ['The subject ignored this advice. The projects on this wall are open source under the MIT licence.'] },
  isoline: { no: '11', t: 'Isoline', p: ['A Python package and command line tool that turns any listed company’s financial statements into scores, quality metrics and reports.', 'More than 21,500 PyPI downloads and 25+ releases, counting its earlier life as telmus. When data is missing it says so, and never turns it into a zero.'], code: 'pip install isoline', l: [['Website', 'https://isolinee.vercel.app'], ['PyPI', 'https://pypi.org/project/isoline'], ['Code', 'https://github.com/shubhwade/isoline']] },
  papertide: { no: '12', t: 'Papertide', p: ['A practice account for the Indian stock market with ₹1,00,000 of virtual money, 30 lessons and eight working labs.', 'It shows what a trade does to your risk before you place it.'], l: [['Open it', 'https://papertidee.vercel.app'], ['Code', 'https://github.com/shubhwade/papertide']] },
  cairnway: { no: '13', t: 'Cairnway', p: ['Hikers stack stones so the next person can find the way.', 'A study-abroad planner for Indian students covering 13 countries. Every figure is labelled official, reported or estimate, and gaps stay blank.'], l: [['Open it', 'https://cairnway.vercel.app'], ['Code', 'https://github.com/shubhwade/cairnway']] },
  fulcrum: { no: '14', t: 'Fulcrum', p: ['What do you actually net from a startup exit, after debt, preferences and tax? Usually less than the headline.', 'Everything is computed in your browser, with no login.'], l: [['Open it', 'https://fulccrum.vercel.app'], ['Code', 'https://github.com/shubhwade/fulcrum']] },
  zephyr: { no: '15', t: 'ZEPHYR ’26', p: ['Three days, 61 events, one website, 20,000+ visitors a day.', 'As Joint Technical Secretary on the TCET Student Council, the subject built and deployed the festival site and handled coordination and financial documentation.'], l: [['Open it', 'https://www.zephyr-tech.in'], ['Code', 'https://github.com/shubhwade/zephyrweb']] },
  hack: { no: '16', t: 'MumbaiHacks 2025', p: ['Qualified for the offline Round 2 of India’s largest agentic AI hackathon, on the FinTech track.'] },
  clipping: { no: '17', t: 'Follow the money', p: ['Three finance desks, one intern.'], rows: [['Dec 2026 – Jan 2027', 'Baroda BNP Paribas Mutual Fund', 'Project Intern, Indian Fixed Income'], ['Sep – Nov 2026', 'Kimatsu India Pvt. Ltd', 'Finance Intern'], ['Jun – Aug 2026', 'Springer Capital Investments LLC', 'Finance Intern']] },
  report: { no: '18', t: 'Lab report', p: ['CGPA 9.0 out of 10. B.E. Information Technology, Mumbai University.', 'The lab ran it twice. Same result.'] },
};
// written on the board in ink that only shows under the torch: x, y, tilt, size, lines
export const CLUES = [
  [228, 412, -4, 32, ['look closer.']],
  [556, 236, 3, 36, ['the best pass is the one', 'nobody saw']],
  [512, 700, -3, 34, ['confidence is a', 'position size']],
  [1034, 384, -2, 38, ['reads footnotes', 'for fun']],
  [1330, 680, 3, 36, ['the tell is always', 'in the cash flow']],
  [1712, 740, -3, 34, ['it was 10', 'all along']],
];
