import StepsScroll from '@/components/shared/StepsScroll';

const STEPS = [
  { n: '01', title: 'Free strategy call', text: 'We learn your business and goals, then send a fixed quote.', when: 'Day 1', img: '/images/process/01-strategy-call.webp', alt: 'Strategy call planning a new website' },
  { n: '02', title: 'Design mockup', text: 'See your homepage before we build. Revise until you love it.', when: 'Days 2–5', img: '/images/process/02-design-mockup.webp', alt: 'Homepage design mockup on a laptop' },
  { n: '03', title: 'Build & review', text: 'We build, write SEO-ready copy and test every device.', when: 'Days 6–12', img: '/images/process/03-build-review.webp', alt: 'Website being built and reviewed' },
  { n: '04', title: 'Launch & support', text: 'We go live, connect Google tools and support you after.', when: 'Day 14', img: '/images/process/04-launch-support.webp', alt: 'Finished website live on a laptop' },
];

export default function Process() {
  return (
    <StepsScroll
      label="How it works"
      title="From first call to launch in four steps"
      intro="No jargon, no surprises. Here is how every Houston web design project runs, from first call to launch."
      steps={STEPS}
    />
  );
}
