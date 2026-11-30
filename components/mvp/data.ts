export type Variant = 'dashboard' | 'calendar' | 'list' | 'cards';

export type Example = { title: string; desc: string; variant: Variant; img: string; features: string[]; timeline: string; build: string };

const T = '2–3 weeks (Starter MVP)';
const T2 = '3–5 weeks (Growth MVP)';

/** The first six are shown by default; the rest expand with "Explore All 20 MVP Examples". */
export const EXAMPLES: Example[] = [
  { title: 'Booking Application', img: '/images/mvp/examples/01-booking.webp', desc: 'Appointments, services and reservations.', variant: 'calendar', build: 'Booking Application', timeline: T, features: ['Service & staff listings', 'Calendar with availability', 'Booking confirmations by email', 'Admin booking management'] },
  { title: 'Real Estate Platform', img: '/images/mvp/examples/02-real-estate.webp', desc: 'Property listings, filters and inquiries.', variant: 'cards', build: 'Real Estate Platform', timeline: T2, features: ['Property listings with photos', 'Search and filters', 'Inquiry forms to agents', 'Admin listing management'] },
  { title: 'CRM Software', img: '/images/mvp/examples/03-crm.webp', desc: 'Customers, leads and sales management.', variant: 'list', build: 'CRM / Business Software', timeline: T, features: ['Contacts and companies', 'Lead pipeline and status', 'Notes and follow-up reminders', 'Dashboard with sales summary'] },
  { title: 'E-Learning Platform', img: '/images/mvp/examples/04-e-learning.webp', desc: 'Courses, lessons and student management.', variant: 'cards', build: 'E-Learning Platform', timeline: T2, features: ['Course and lesson pages', 'Student sign-up and login', 'Progress tracking', 'Admin course management'] },
  { title: 'Service Marketplace', img: '/images/mvp/examples/05-service-marketplace.webp', desc: 'Provider listings and service requests.', variant: 'cards', build: 'Marketplace', timeline: T2, features: ['Provider profiles and listings', 'Service request forms', 'Search and categories', 'Admin approvals'] },
  { title: 'Inventory Management', img: '/images/mvp/examples/06-inventory.webp', desc: 'Products, stock and inventory tracking.', variant: 'dashboard', build: 'CRM / Business Software', timeline: T, features: ['Product and stock lists', 'Low-stock alerts', 'Stock in / out records', 'Dashboard overview'] },
  { title: 'Food Delivery App', img: '/images/mvp/examples/07-food-delivery.webp', desc: 'Menus, orders and delivery tracking.', variant: 'cards', build: 'Marketplace', timeline: T2, features: ['Restaurant menus', 'Cart and order flow', 'Order status updates', 'Admin order dashboard'] },
  { title: 'Fitness & Wellness Tracker', img: '/images/mvp/examples/08-fitness.webp', desc: 'Workouts, plans and progress for members.', variant: 'dashboard', build: 'Web Application', timeline: T, features: ['Member accounts', 'Workout and plan library', 'Progress charts', 'Admin member management'] },
  { title: 'Job Board', img: '/images/mvp/examples/09-job-board.webp', desc: 'Job listings, applications and employers.', variant: 'list', build: 'Marketplace', timeline: T, features: ['Job listings with filters', 'Candidate applications', 'Employer accounts', 'Admin moderation'] },
  { title: 'Event & Ticketing Platform', img: '/images/mvp/examples/10-events.webp', desc: 'Events, registrations and attendee lists.', variant: 'calendar', build: 'Booking Application', timeline: T, features: ['Event pages and schedules', 'Registration and tickets', 'Attendee management', 'Check-in list'] },
  { title: 'Telehealth Appointments', img: '/images/mvp/examples/11-telehealth.webp', desc: 'Patient bookings and provider schedules.', variant: 'calendar', build: 'Booking Application', timeline: T2, features: ['Provider profiles', 'Appointment scheduling', 'Patient accounts', 'Admin dashboard'] },
  { title: 'Community & Membership Site', img: '/images/mvp/examples/12-community.webp', desc: 'Member profiles, posts and gated content.', variant: 'list', build: 'Web Application', timeline: T, features: ['Member sign-up and login', 'Profiles and posts', 'Gated content areas', 'Admin moderation'] },
  { title: 'Project Management Tool', img: '/images/mvp/examples/13-project-management.webp', desc: 'Tasks, boards and team collaboration.', variant: 'dashboard', build: 'SaaS Platform', timeline: T2, features: ['Projects and task boards', 'Assignees and due dates', 'Comments', 'Dashboard overview'] },
  { title: 'HR & Employee Portal', img: '/images/mvp/examples/14-hr-portal.webp', desc: 'Staff records, leave requests and documents.', variant: 'list', build: 'CRM / Business Software', timeline: T, features: ['Employee directory', 'Leave requests and approvals', 'Document storage', 'Admin controls'] },
  { title: 'Invoicing & Billing', img: '/images/mvp/examples/15-invoicing.webp', desc: 'Clients, invoices and payment status.', variant: 'dashboard', build: 'SaaS Platform', timeline: T, features: ['Client records', 'Invoice creation and PDFs', 'Payment status tracking', 'Revenue dashboard'] },
  { title: 'Restaurant Ordering', img: '/images/mvp/examples/16-restaurant-ordering.webp', desc: 'Online menu, orders and kitchen view.', variant: 'cards', build: 'Web Application', timeline: T, features: ['Digital menu', 'Order placement', 'Kitchen order view', 'Admin menu management'] },
  { title: 'Car & Equipment Rental', img: '/images/mvp/examples/17-car-rental.webp', desc: 'Availability, bookings and customer records.', variant: 'calendar', build: 'Booking Application', timeline: T2, features: ['Item catalogue', 'Availability calendar', 'Booking requests', 'Admin fleet management'] },
  { title: 'Crowdfunding Platform', img: '/images/mvp/examples/18-crowdfunding.webp', desc: 'Campaigns, pledges and progress tracking.', variant: 'cards', build: 'Marketplace', timeline: T2, features: ['Campaign pages', 'Pledge tracking', 'Backer accounts', 'Admin campaign review'] },
  { title: 'Subscription Management', img: '/images/mvp/examples/19-subscriptions.webp', desc: 'Plans, subscribers and renewals.', variant: 'dashboard', build: 'SaaS Platform', timeline: T2, features: ['Plans and subscribers', 'Renewal tracking', 'Customer accounts', 'Admin dashboard'] },
  { title: 'Custom SaaS Idea', img: '/images/mvp/examples/20-custom-saas.webp', desc: 'Your own product, scoped to the essentials.', variant: 'dashboard', build: 'SaaS Platform', timeline: 'Scoped after discovery', features: ['One core workflow', 'User accounts', 'Admin dashboard', 'Source code handover'] },
];

export const INCLUDED = [
  ['Product Strategy', 'Requirement analysis and feature planning.'],
  ['UI/UX Design', 'Up to 5 professionally designed screens.'],
  ['Frontend Development', 'Responsive web application.'],
  ['Backend Development', 'Core business logic and APIs.'],
  ['Database Integration', 'Application data management.'],
  ['User Authentication', 'Registration and secure login.'],
  ['Admin Dashboard', 'Basic application management.'],
  ['Core Functionality', 'One essential business workflow.'],
  ['Testing & QA', 'Functional testing and bug fixing.'],
  ['Deployment', 'Basic deployment and source code handover.'],
] as const;

export const STEPS = [
  ['Discovery', 'Understand your idea, audience and requirements.'],
  ['Planning', 'Define the essential features and project scope.'],
  ['UI/UX Design', 'Design your application interface.'],
  ['Development', 'Build and integrate your core functionality.'],
  ['Testing & Launch', 'Test, deploy and hand over your MVP.'],
] as const;

export const PACKAGES = [
  { name: 'Starter MVP', price: '$999', best: 'Best for validating your startup idea.', featured: true, items: ['Up to 5 UI screens', 'One core workflow', 'Up to 2 user roles', 'Basic admin dashboard', '14-day bug support', 'Estimated 2–3 weeks'] },
  { name: 'Growth MVP', price: '$1,999', best: 'For startups requiring more functionality.', featured: false, items: ['Up to 10 UI screens', 'Up to 3 core workflows', 'Enhanced admin dashboard', 'Limited integrations', '30-day bug support', 'Estimated 3–5 weeks'] },
  { name: 'Advanced MVP', price: '$2,999+', best: 'For more complex product requirements.', featured: false, items: ['Up to 15 UI screens', 'Custom business workflows', 'Advanced admin dashboard', 'Scope-based integrations', '60-day bug support', 'Estimated 5–8 weeks'] },
] as const;

export const PORTFOLIO = [
  { title: 'Booking Management Platform', sub: 'Custom web application', variant: 'calendar' as Variant },
  { title: 'Real Estate Platform', sub: 'Custom platform development', variant: 'cards' as Variant },
  { title: 'Transportation Booking System', sub: 'Booking and management solution', variant: 'list' as Variant },
  { title: 'E-Commerce Management', sub: 'Custom admin portal', variant: 'dashboard' as Variant },
];

export const STACK = ['React', 'Next.js', 'Node.js', 'Laravel', 'MySQL', 'Firebase', 'Supabase', 'Figma'];

export const WHY = [
  ['Startup-focused development approach', 'We scope around what you need to validate first.'],
  ['Affordable and transparent pricing', 'Fixed starting prices, with extras quoted clearly.'],
  ['Direct communication with the team', 'Talk directly to the people building your product.'],
  ['Custom design and development', 'Built around your idea, not a template.'],
  ['Complete source code handover', 'The code is yours after completion and payment.'],
  ['Flexible future development', 'Add features in later phases as you grow.'],
] as const;

export const FAQS = [
  { q: 'What is an MVP?', a: 'A Minimum Viable Product is a functional first version of your application containing the essential features needed to test your idea with real users.' },
  { q: 'Can you really build an MVP for $999?', a: 'Yes, for a basic application that fits our predefined starter package. Complex requirements are quoted separately.' },
  { q: 'How long does MVP development take?', a: 'A starter MVP is estimated to take 2–3 weeks after the scope is approved.' },
  { q: 'Will I own the source code?', a: 'Yes. Source code handover is included after project completion and full payment.' },
  { q: 'Does the package include mobile applications?', a: 'The starter package includes a responsive web application. Native iOS and Android applications require a separate quotation.' },
  { q: 'Are payment gateways and AI integrations included?', a: 'Advanced integrations are quoted separately based on requirements.' },
  { q: 'Can I add more features after launch?', a: 'Yes. Additional features can be planned as future development phases.' },
  { q: 'Are there any additional costs?', a: 'Hosting, domain registration, paid APIs, third-party services and ongoing maintenance are not included.' },
];

export const BUILD_OPTIONS = ['Web Application', 'SaaS Platform', 'Booking Application', 'Marketplace', 'E-Learning Platform', 'Real Estate Platform', 'CRM / Business Software', 'Other'];
export const BUDGET_OPTIONS = ['$999 – $2,000', '$2,000 – $3,000', '$3,000 – $5,000', '$5,000+', 'Not sure yet'];
export const START_OPTIONS = ['As soon as possible', 'Within 30 days', 'In 1–3 months', 'Just exploring'];
