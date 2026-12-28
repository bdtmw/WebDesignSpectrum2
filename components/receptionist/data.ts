export const TRUST = [
  ['24/7', 'Always Answering', 'Nights and weekends too', 'Callers get a response even when your team is closed or busy.'],
  ['Custom', 'Trained On Your Business', 'Your services, your answers', 'Set up around your hours, services, FAQs and booking rules.'],
  ['Live', 'Human Handover', 'People stay in control', 'Transfer urgent or complex calls to your team.'],
  ['Log', 'Call Records', 'See every conversation', 'Summaries and caller details sent to you after each call.'],
] as const;

export const COMPARE = [
  ['After hours', 'Calls go to voicemail', 'Calls are answered'],
  ['Busy lines', 'Callers wait or hang up', 'Several calls handled at once'],
  ['Bookings', 'Call back later to schedule', 'Booked during the call'],
  ['Lead details', 'Scribbled notes, easy to lose', 'Captured and sent to you'],
  ['Repeat questions', 'Staff answer them all day', 'Answered automatically'],
] as const;

export const INCLUDED = [
  ['Call Answering', 'A natural-sounding voice assistant that greets callers in your business name.'],
  ['Appointment Booking', 'Books, reschedules and cancels appointments against your calendar.'],
  ['Lead Capture', 'Collects name, number and reason for the call, then sends it to you.'],
  ['FAQ Answers', 'Answers common questions about hours, location, services and pricing you approve.'],
  ['Call Transfer', 'Routes urgent or complex calls to a real person based on your rules.'],
  ['Summaries & Transcripts', 'A written record of each call, so nothing gets missed.'],
  ['Tool Integrations', 'Connects to your calendar, CRM or email where your tools allow it.'],
  ['Testing & Tuning', 'We test real call scenarios and refine the answers before and after launch.'],
] as const;

export const INDUSTRIES = [
  ['Dental & Medical Clinics', 'Appointment requests, directions and office hours. Medical compliance needs are scoped separately.'],
  ['Home Services', 'Plumbing, HVAC, roofing and electrical: capture job details while your crew is on site.'],
  ['Law Firms', 'Intake questions and consultation booking, without giving legal advice.'],
  ['Salons & Spas', 'Bookings, rescheduling and service questions while staff are with clients.'],
  ['Real Estate', 'Property inquiries, viewing requests and lead qualification.'],
  ['Restaurants', 'Reservations, opening hours and common menu questions.'],
] as const;

export const STEPS = [
  ['Discovery', 'We learn how your calls work today and what callers ask.', '01-discovery'],
  ['Call Flow Planning', 'We map greetings, questions, booking rules and when to hand over.', '02-planning'],
  ['Voice & Knowledge Setup', 'We set up the voice and load your approved business information.', '03-design'],
  ['Integration & Testing', 'We connect your calendar and tools, then test real call scenarios.', '04-development'],
  ['Go Live', 'Forward your calls, review the logs and fine-tune the answers.', '05-launch'],
] as const;

export const PACKAGES = [
  { name: 'AI Starter', price: '$299', best: 'Answers calls and captures leads.', featured: false, items: ['AI voice answering 24/7', '1 phone number', 'Greeting & common FAQs', 'Lead capture by email', 'Call summaries', '14-day tuning support'] },
  { name: 'AI Business', price: '$599', best: 'For businesses that book appointments.', featured: true, items: ['Everything in AI Starter', 'Appointment booking', 'Calendar integration', 'Call transfer to your team', 'SMS or email confirmations', '30-day tuning support'] },
  { name: 'AI Custom', price: '$999+', best: 'For complex call flows and integrations.', featured: false, items: ['Everything in AI Business', 'CRM integration', 'Multiple call flows', 'Additional languages', 'Multiple locations', '60-day tuning support'] },
] as const;

export const FAQS = [
  { q: 'What is an AI receptionist?', a: 'It is a voice assistant that answers your business phone, replies to common questions, books appointments, captures caller details and transfers calls to your team when needed.' },
  { q: 'Can I keep my current phone number?', a: 'In most cases, yes. You forward calls from your existing number, either all the time or only when you are busy or closed.' },
  { q: 'Will callers know they are talking to AI?', a: 'We recommend the greeting says so. Callers can also be given the option to reach a person.' },
  { q: 'What happens if it cannot answer a question?', a: 'It takes a message or transfers the call, depending on the rules you choose. It is set up to answer from your approved information.' },
  { q: 'Which tools can it connect to?', a: 'Common calendars and CRMs can usually be connected. We confirm your specific tools during discovery.' },
  { q: 'Are there monthly costs?', a: 'Yes. Phone number, call minutes, AI usage and any third-party subscriptions are billed separately from the setup price. We estimate them before you start.' },
  { q: 'How long does setup take?', a: 'A starter setup is estimated at 1–2 weeks after we receive your business information. Custom integrations take longer.' },
];

export const BUSINESS_OPTIONS = ['Dental / Medical', 'Home Services', 'Law Firm', 'Salon / Spa', 'Real Estate', 'Restaurant', 'Other'];
export const VOLUME_OPTIONS = ['Under 100 calls a month', '100 – 500 calls a month', '500+ calls a month', 'Not sure'];
