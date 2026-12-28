/**
 * What each feature page says beyond the list of features in features.ts: the story of how
 * the area actually works, which other areas it leans on, and how its page is put together.
 * Nothing here may promise more than the items in features.ts.
 */
export interface Extra {
  /** The small label above the headline. */
  eyebrow: string;
  /**
   * How the page is built, so the nine pages do not read as one page with a new heading.
   * - demo: an interactive piece carries the page, so the headline stands alone above it.
   * - split: a screenshot sits beside the headline, and the story runs down the page.
   * - wide: the gain to the owner comes first, because there is little to show on a screen.
   */
  shape: 'demo' | 'split' | 'wide';
  flowTitle: string;
  flowLead?: string;
  flow: { title: string; text: string }[];
  /** Three areas this one leans on, most useful first. */
  related: string[];
  cta: { title: string; text: string };
  /** An honest word about what is not finished yet. */
  note?: string;
}

export const EXTRAS: Record<string, Extra> = {
  fees: {
    eyebrow: 'Fees and collections',
    shape: 'split',
    flowTitle: 'Where a rupee goes, from the fee list to your books',
    flowLead: 'Five steps, and a name against every one of them.',
    flow: [
      { title: 'The fee list', text: 'Made once, given to as many classes as you like, with your own due dates.' },
      { title: 'Each child’s bill', text: 'Discounts, sibling rates and optional fees for bus or hostel are already in it.' },
      { title: 'The reminder', text: 'On WhatsApp before the date, and again if it passes. Nobody has to make the call.' },
      { title: 'The payment', text: 'UPI in the same chat, or cash and cheque at the office. Part payments close the oldest dues first.' },
      { title: 'The receipt', text: 'Your school’s name, your own numbers, kept for ever. It cannot be edited by anyone.' },
    ],
    related: ['alerts', 'control', 'students'],
    cta: {
      title: 'See it with your own fee structure',
      text: 'Send us your fee list and we will set it up for the demo, so you are looking at your school and not ours.',
    },
  },
  transport: {
    eyebrow: 'Transport and live bus',
    shape: 'demo',
    flowTitle: 'One trip, from the first stop to the empty bus',
    flowLead: 'It runs on the driver’s phone. There is nothing to fit in a vehicle.',
    flow: [
      { title: 'The route is set', text: 'Vehicle, driver, stops, pickup and drop times, and who rides from where.' },
      { title: 'The driver starts', text: 'On their own phone, which shows only that driver’s trips and children.' },
      { title: 'Children board', text: 'By scanning a QR code or choosing the name, in the morning and in the afternoon.' },
      { title: 'Parents follow', text: 'Only parents of that route, only while it is running, with the minutes to their stop.' },
      { title: 'The trip ends', text: 'Only after the driver confirms the vehicle is empty. Then the location is gone.' },
    ],
    related: ['alerts', 'students', 'control'],
    cta: {
      title: 'Try it on one of your own routes',
      text: 'Give us a route and a few stops. In the demo you will watch it move on a map of your city.',
    },
  },
  alerts: {
    eyebrow: 'WhatsApp and parent app',
    shape: 'demo',
    flowTitle: 'How one message reaches one family',
    flowLead: 'Nobody types it, and it never goes to the wrong class.',
    flow: [
      { title: 'Something happens', text: 'A class is saved, a fee falls due, a payment comes in, a result is published.' },
      { title: 'The family is picked', text: 'Only the parents it is about, under the mobile number the school has.' },
      { title: 'In their language', text: 'English or Hindi. Each parent chooses once and never has to again.' },
      { title: 'In your name', text: 'The message carries your school’s name, not a teacher’s private number.' },
      { title: 'They can act', text: 'Pay by UPI, open the receipt or the report card, straight from the message.' },
    ],
    related: ['fees', 'attendance', 'transport'],
    cta: {
      title: 'Hear it the way your parents will',
      text: 'We will send the same messages to your own number, in your school’s name, before you decide.',
    },
  },
  attendance: {
    eyebrow: 'AR attendance',
    shape: 'demo',
    flowTitle: 'A class marked in the time it takes to look at it',
    flowLead: 'The camera suggests. A teacher always decides.',
    flow: [
      { title: 'The teacher opens the class', text: 'On the phone they already carry. Nothing new to buy.' },
      { title: 'The phone looks', text: 'A name appears over each child it recognises.' },
      { title: 'The rest are listed', text: 'Whoever was not seen is put in front of the teacher by name.' },
      { title: 'The teacher confirms', text: 'They change anything that is wrong, and save. Their name is on it.' },
      { title: 'Parents hear', text: 'Only the families of the children marked absent get a message.' },
    ],
    related: ['alerts', 'staff', 'learning'],
    cta: {
      title: 'Ask us the hard questions about the camera',
      text: 'Consent, accuracy, what happens to the picture, and what a teacher can override. We answer all of it in writing.',
    },
  },
  learning: {
    eyebrow: 'Exams and learning',
    shape: 'split',
    flowTitle: 'From a chapter to a report card',
    flowLead: 'Marks are typed once, and everything after that comes from them.',
    flow: [
      { title: 'Choose chapters and marks', text: 'The teacher says what the paper should cover and how long it should be.' },
      { title: 'The paper comes out', text: 'With its answers, ready to print. Questions from the bank, from your teachers, or written with AI and checked.' },
      { title: 'Marks go in once', text: 'By exam, class and subject, with your own grades and pass marks.' },
      { title: 'You see the weak spots', text: 'Results by subject, class and teacher, next to the last exam.' },
      { title: 'Report cards go out', text: 'On paper, on WhatsApp and in the parent app, with your logo and your remarks.' },
    ],
    related: ['attendance', 'alerts', 'students'],
    cta: {
      title: 'Bring a paper you already set',
      text: 'We will build the same one in the demo, so you can judge the questions rather than the software.',
    },
  },
  staff: {
    eyebrow: 'Staff and salaries',
    shape: 'split',
    flowTitle: 'From a day off to a payslip',
    flowLead: 'Attendance, leave and salary are one record, so the month ends without a spreadsheet.',
    flow: [
      { title: 'Leave is asked for', text: 'By the person, under the leave plan that applies to them.' },
      { title: 'Someone approves it', text: 'The principal or whoever you choose. Days left are counted for you.' },
      { title: 'The month closes', text: 'Unpaid leave and extra days are already worked out from attendance.' },
      { title: 'You check and pay', text: 'Nobody can change their own salary, except the owner of the school.' },
      { title: 'Payslips go out', text: 'To print or save as PDF, with a report for the whole year.' },
    ],
    related: ['attendance', 'control', 'fees'],
    cta: {
      title: 'Bring last month’s salary sheet',
      text: 'We will put it in during the demo and you can check our numbers against yours, line by line.',
    },
  },
  students: {
    eyebrow: 'Admissions and students',
    shape: 'split',
    flowTitle: 'One record, from the first phone call to the last day',
    flowLead: 'Nothing is retyped, and nothing is thrown away.',
    flow: [
      { title: 'The enquiry', text: 'Who called, who visited, what they were told, and who still needs an answer.' },
      { title: 'The admission', text: 'Family, health, documents and your own fields. Whole classes come in from Excel, with mistakes shown row by row.' },
      { title: 'The year runs', text: 'Fees, attendance, bus and results all hang off the same record.' },
      { title: 'Up a class', text: 'Move whole classes at the end of the year, and choose who repeats or leaves.' },
      { title: 'The certificate', text: 'Transfer, bonafide or character, made from the record in a minute.' },
    ],
    related: ['fees', 'attendance', 'alerts'],
    cta: {
      title: 'Send us one class from your Excel',
      text: 'We will import it before the demo, mistakes and all, so you can see exactly what moving your data looks like.',
    },
  },
  control: {
    eyebrow: 'Owner control',
    shape: 'wide',
    flowTitle: 'What an owner opens in the morning',
    flow: [
      { title: 'The day at a glance', text: 'Money in, students and staff present, and what needs a decision from you.' },
      { title: 'Any school, in one tap', text: 'Open one of your schools and come back out, under the same sign-in.' },
      { title: 'Who changed what', text: 'Cancelled receipts, new discounts, changed salaries and roles — each with a name and a time.' },
      { title: 'Share the day', text: 'A summary ready to send on WhatsApp when the day closes.' },
    ],
    related: ['fees', 'staff', 'alerts'],
    cta: {
      title: 'Ask for the owner’s view first',
      text: 'Most demos start with the office. We will start with your page, because that is the one you will actually open.',
    },
  },
  campus: {
    eyebrow: 'Campus',
    shape: 'wide',
    flowTitle: 'The registers that usually live on their own',
    flowLead:
      'Library, hostel, gate, canteen and stock, joined to the same students, staff and fees as everything else.',
    flow: [
      { title: 'One sign-in', text: 'No separate software, and no separate list of students to keep up to date.' },
      { title: 'Dues in one place', text: 'A lost book or a canteen balance shows up next to the school fees.' },
      { title: 'Know who is inside', text: 'Visitors, staff and children, and who is allowed to take a child home.' },
    ],
    related: ['students', 'fees', 'control'],
    note:
      'Campus is the newest area and parts of it are still being built. Ask us on the call what is ready for your school today, and we will put it in writing with the price.',
    cta: {
      title: 'Tell us which register hurts most',
      text: 'Library, hostel, gate or canteen. We will show you where it fits and what it would take to start.',
    },
  },
};
