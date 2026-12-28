export interface Feature {
  name: string;
  note: string;
  /** Promised here, but still to be built. Never shown on the page: it stops the launch. */
  todo?: boolean;
}
export interface Group {
  key: string;
  title: string;
  /** For the menu of areas */
  short: string;
  /** The promise to the owner */
  headline: string;
  lead: string;
  /** What changes for the owner */
  gains: { title: string; text: string }[];
  items: Feature[];
}

export const GROUPS: Group[] = [
  {
    key: 'fees',
    title: 'Fees and collections',
    short: 'Know what came in, what is late, and why.',
    headline: 'Every rupee is accounted for',
    lead: 'From the fee list to the last receipt, you see what was billed, what came in and who still has to pay. Without waiting for the month to end.',
    gains: [
      {
        title: 'No quiet changes',
        text: 'A receipt cannot be edited. It can only be cancelled, with a reason and a name you can see.',
      },
      {
        title: 'Money comes in sooner',
        text: 'Parents get a reminder on WhatsApp and pay by UPI in the same chat.',
      },
      {
        title: 'Discounts stay in your hands',
        text: 'Only on the fees you allow, and only by the people you choose.',
      },
    ],
    items: [
      {
        name: 'Fee lists by class',
        note: 'Make one once and give it to as many classes as you like.',
      },
      { name: 'Monthly, instalments or yearly', note: 'With your own due dates.' },
      {
        name: 'Online payment',
        note: 'UPI, cards and net banking, with the receipt sent at once.',
        todo: true,
      },
      { name: 'Part payments', note: 'Any amount, any day. The oldest dues are closed first.' },
      {
        name: 'Automatic late fees',
        note: 'By your rules, with a limit and a way to waive them.',
        todo: true,
      },
      { name: 'Discounts', note: 'Siblings, staff children, merit or your own.' },
      { name: 'Optional fees', note: 'Bus, hostel or activities, for the months they are used.' },
      { name: 'Overdue follow-up', note: 'Each call, each promise and the date it was made for.' },
      { name: 'Receipts', note: 'Your school name, your own numbers, kept for ever.' },
      {
        name: 'Accounting and Tally',
        note: 'Income and expenses, ready for your accountant.',
        todo: true,
      },
    ],
  },
  {
    key: 'transport',
    title: 'Transport and live bus',
    short: 'Every bus on one map, every child accounted for.',
    headline: 'Every bus on one map',
    lead: 'Parents follow the bus to their stop. You see all your vehicles at once. It runs on the driver’s phone, so there is no GPS device to buy for each bus.',
    gains: [
      {
        title: 'The phone stops ringing',
        text: 'Parents see the bus and the minutes left, so they do not have to call the school.',
      },
      {
        title: 'No device in every bus',
        text: 'The driver’s phone is enough. Add a new vehicle in a minute.',
      },
      {
        title: 'Nobody left behind',
        text: 'A trip can end only after the driver confirms that the vehicle is empty.',
      },
    ],
    items: [
      { name: 'Live bus on the map', note: 'For parents of that route, only during the trip.' },
      { name: 'All buses on one map', note: 'For the owner and the transport office.', todo: true },
      { name: 'Time to each stop', note: 'Counted again as the bus moves.' },
      { name: '“5 minutes away” alert', note: 'On WhatsApp and in the app.', todo: true },
      { name: 'Boarding, both ways', note: 'By scanning a QR code or choosing the name.' },
      { name: 'Arrival at school', note: 'Confirmed for each child at the gate.', todo: true },
      { name: 'Driver app', note: 'Only the trips and children of that driver.' },
      {
        name: 'Routes, stops and seats',
        note: 'Who rides from where, and how many seats are left.',
      },
      { name: 'Trip history', note: 'When each bus left, stopped and arrived.', todo: true },
    ],
  },
  {
    key: 'alerts',
    title: 'WhatsApp and parent app',
    short: 'The right message, before a parent has to ask.',
    headline: 'Parents hear it from you first',
    lead: 'Absence, fees, bus, homework and results reach parents on WhatsApp and in the app, in the language they choose. Sent by the system, not by a person with a phone.',
    gains: [
      {
        title: 'Trust you can feel',
        text: 'Parents who know what is happening stay longer and recommend the school.',
      },
      {
        title: 'One voice',
        text: 'Every message has the name of your school and goes only to the parents it is meant for.',
      },
      { title: 'No more class groups', text: 'No private numbers shared, no arguments at night.' },
    ],
    items: [
      { name: 'WhatsApp alerts', note: 'For absence, fees, bus, results and notices.', todo: true },
      { name: 'Hindi and English', note: 'Each parent chooses once.', todo: true },
      { name: 'Parent app', note: 'All children of a family under one mobile number.' },
      {
        name: 'Homework and notices',
        note: 'With pictures and PDF, for a school, class or section.',
      },
      { name: 'Fees and receipts', note: 'What is paid, what is left and by when.' },
      { name: 'Corrections by parents', note: 'They ask for a change, the school approves it.' },
      {
        name: 'Complaints and requests',
        note: 'With an answer time, so nothing is forgotten.',
        todo: true,
      },
      {
        name: 'Photo gallery',
        note: 'School events, for the parents of those classes.',
        todo: true,
      },
    ],
  },
  {
    key: 'attendance',
    title: 'AR attendance',
    short: 'Hold up the phone. The class is marked.',
    headline: 'Attendance as fast as looking at the class',
    lead: 'The teacher holds up a phone and a name appears over each child. Whoever is not seen is listed. The teacher checks it and saves.',
    gains: [
      { title: 'Lessons start on time', text: 'No roll call at the start of every day.' },
      {
        title: 'Numbers you can believe',
        text: 'You see which classes are marked, by whom and at what time.',
      },
      {
        title: 'A person always decides',
        text: 'The camera suggests, the teacher confirms. It is used only with the consent of parents.',
      },
    ],
    items: [
      {
        name: 'AR attendance',
        note: 'Names appear over the children on the teacher’s phone.',
        todo: true,
      },
      { name: 'One-tap attendance', note: 'Everyone is present until marked otherwise.' },
      { name: 'Classes still to be marked', note: 'On your first page, every morning.' },
      { name: 'Attendance for each period', note: 'For senior classes.', todo: true },
      {
        name: 'Cards and fingerprint devices',
        note: 'If you already have them at the gate.',
        todo: true,
      },
      { name: 'Staff attendance and leave', note: 'Requests, approvals and days left.' },
      { name: 'Substitute for the day', note: 'Hand a class over when its teacher is away.' },
      { name: 'Holidays and working days', note: 'Set once for the year.' },
    ],
  },
  {
    key: 'learning',
    title: 'Exams and learning',
    short: 'From the question paper to the report card.',
    headline: 'Better papers, faster results',
    lead: 'Teachers put a paper together in minutes, enter marks once, and parents get a report card that carries your school’s name and style.',
    gains: [
      {
        title: 'See where a class is weak',
        text: 'Results by subject, class and teacher, compared with the last exam.',
      },
      { title: 'Teachers get evenings back', text: 'No typing of papers, no adding up of marks.' },
      {
        title: 'Report cards you are proud of',
        text: 'With your logo, your grades and your remarks.',
      },
    ],
    items: [
      {
        name: 'Question papers',
        note: 'Choose chapters and marks. The paper and the answers are ready to print.',
      },
      {
        name: 'Questions written with AI',
        note: 'From a chapter, checked by a person before use.',
        todo: true,
      },
      { name: 'Your own question bank', note: 'Next to ours, only for your school.', todo: true },
      { name: 'Exams and marks', note: 'With your own grades and pass marks.', todo: true },
      { name: 'Report cards', note: 'Printed, on WhatsApp and in the app.', todo: true },
      { name: 'Homework', note: 'Given once, seen by every parent of the class.' },
      { name: 'Timetable', note: 'With substitutes when a teacher is away.', todo: true },
      { name: 'Online tests', note: 'Marked by the system.', todo: true },
    ],
  },
  {
    key: 'staff',
    title: 'Staff and salaries',
    short: 'From joining to payslip, without a spreadsheet.',
    headline: 'Salaries that are right the first time',
    lead: 'Attendance, leave and salary are one record. When the month ends, unpaid days are already worked out.',
    gains: [
      { title: 'No month-end rush', text: 'Check the days, approve, pay.' },
      {
        title: 'Private stays private',
        text: 'You decide who may see salaries. Most people see only their own.',
      },
      {
        title: 'The full history',
        text: 'Every raise, award and paper of a person, with its date.',
      },
    ],
    items: [
      { name: 'Staff profiles', note: 'Subjects, classes, documents and your own fields.' },
      {
        name: 'Salary from attendance',
        note: 'Unpaid leave and extra days are worked out for you.',
      },
      { name: 'Payslips and year report', note: 'To print or save as PDF.' },
      { name: 'Leave plans', note: 'Different rules for different people.' },
      { name: 'Awards and history', note: 'What each person did well, and when.' },
      { name: 'Unused leave', note: 'Carried to the next year by your rules.', todo: true },
    ],
  },
  {
    key: 'students',
    title: 'Admissions and students',
    short: 'From the first enquiry to the leaving certificate.',
    headline: 'One record for each child',
    lead: 'From the first phone call to the leaving certificate, everything about a child is in one place, and only the right people can open it.',
    gains: [
      {
        title: 'No enquiry is lost',
        text: 'See who called, who visited and who still needs an answer.',
      },
      {
        title: 'Certificates in a minute',
        text: 'Transfer, bonafide and character certificates from the record.',
      },
      {
        title: 'A calm start of the year',
        text: 'Move whole classes up, and choose who repeats or leaves.',
      },
    ],
    items: [
      {
        name: 'Admission enquiries',
        note: 'With follow-up, documents and an online form.',
        todo: true,
      },
      { name: 'Student profiles', note: 'Family, health, documents, fees and attendance.' },
      {
        name: 'Import from Excel',
        note: 'Mistakes are shown row by row before anything is saved.',
      },
      { name: 'ID cards', note: 'With a photo and the QR code for the bus.', todo: true },
      { name: 'Certificates', note: 'Transfer, bonafide and character.', todo: true },
      { name: 'Move classes up', note: 'At the end of the year, in one go.' },
      { name: 'Your own fields', note: 'For what only your school needs to know.' },
    ],
  },
  {
    key: 'control',
    title: 'Owner control',
    short: 'All your schools, on one page, wherever you are.',
    headline: 'Your schools, without being there',
    lead: 'Compare your schools, open any one of them, and see who changed what. From your phone, on any day.',
    gains: [
      {
        title: 'All schools side by side',
        text: 'Collections, attendance and overdue fees, today and against last month.',
      },
      { title: 'You set the limits', text: 'Choose what each role can see, change or approve.' },
      {
        title: 'A trail for everything',
        text: 'Who changed what, and when. It cannot be switched off by the school.',
      },
    ],
    items: [
      { name: 'All schools in one view', note: 'For trusts and groups.', todo: true },
      { name: 'The day at a glance', note: 'Money, people and what needs you today.' },
      { name: 'Daily summary', note: 'Ready to share on WhatsApp when the day closes.' },
      { name: 'Your own roles', note: 'Principal, clerk, teacher, or one you make yourself.' },
      { name: 'Activity log', note: 'Every change, with a name and a time.' },
      { name: 'Reports and Excel export', note: 'Of every list.', todo: true },
    ],
  },
  {
    key: 'campus',
    title: 'Campus',
    short: 'Library, hostel, gate, canteen and stock.',
    headline: 'The rest of the campus, in the same system',
    lead: 'The parts that usually live in separate registers, joined to the same students, staff and fees.',
    gains: [
      {
        title: 'One sign-in',
        text: 'No separate software for the library, the gate or the hostel.',
      },
      {
        title: 'Dues in one place',
        text: 'A lost book or a canteen balance shows up with the fees.',
      },
      { title: 'Know who is inside', text: 'Visitors, staff and children, at any moment.' },
    ],
    items: [
      { name: 'Library', note: 'Books, issue, return and fines.', todo: true },
      { name: 'Hostel', note: 'Rooms, beds, meals and outings.', todo: true },
      {
        name: 'Visitors and gate',
        note: 'Who came, to meet whom, and who may take a child.',
        todo: true,
      },
      {
        name: 'Canteen and wallet',
        note: 'Children pay without cash. Parents see what they bought.',
        todo: true,
      },
      { name: 'Inventory', note: 'What the school owns, and where it is.', todo: true },
    ],
  },
];

const all = GROUPS.flatMap((g) => g.items);
export const FEATURE_COUNT = all.length;
/** Read by the launch check in astro.config.mjs. */
export const NOT_BUILT = all.filter((f) => f.todo).map((f) => f.name);
