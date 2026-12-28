/** Question, answer, and whether it is also on the home page. */
export const QUESTIONS: { ask: string; answer: string; home?: boolean }[] = [
  {
    ask: 'What does it cost?',
    answer:
      'It depends on how many students you have, which parts you use and how many schools you run. You get a written quotation with a price for each part.',
    home: true,
  },
  {
    ask: 'Can we bring our data from Excel or another software?',
    answer:
      'Yes for students and staff, from an Excel list. If your old software can give you an Excel file, start with that.',
    home: true,
  },
  {
    ask: 'Who trains our staff?',
    answer: 'We do. Each person learns only their own part, on your own data.',
    home: true,
  },
  {
    ask: 'Do we need new computers or GPS devices?',
    answer:
      'No. The school app opens in a browser. The bus is followed through the driver’s phone, which needs internet on the road.',
    home: true,
  },
  {
    ask: 'Can we start with one school and add the others later?',
    answer: 'Yes. Each school has its own students, fees and staff, under the same owner.',
    home: true,
  },
  {
    ask: 'What happens if we do not renew?',
    answer: 'You can still open and read your records. You cannot add new ones until you renew.',
    home: true,
  },
  {
    ask: 'Do we pay for each parent or teacher?',
    answer: 'No. The price depends on students, not on how many people sign in.',
  },
  {
    ask: 'Which boards does it work with?',
    answer: 'CBSE, CISCE and state boards. You set your own classes, subjects and grades.',
  },
  {
    ask: 'Do WhatsApp messages cost extra?',
    answer:
      'WhatsApp charges for messages. Your quotation shows this cost on its own line, so there is no surprise later.',
  },
];
