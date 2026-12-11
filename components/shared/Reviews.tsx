import ReviewsCarousel from './ReviewsCarousel';
import { REVIEWS } from '@/lib/reviews';

export default function Reviews({
  label = 'Client reviews',
  lead = 'Real reviews.',
  muted = 'Real business results.',
  summary = 'Verified 5-star reviews from small business owners',
  emphasis = '5-star',
}: { label?: string; lead?: string; muted?: string; summary?: string; emphasis?: string }) {
  const [before, after] = summary.split(emphasis);
  return (
<section className="section rv-section" id="reviews">
  <div className="container">
    <div className="rv-head">
      <div>
        <span className="label">{label}</span>
        <h2 className="section-title">{lead} <span className="rv-muted">{muted}</span></h2>
      </div>
      <p className="rv-summary">{before}<em>{emphasis}</em>{after}</p>
    </div>
    <ReviewsCarousel reviews={REVIEWS} />
  </div>
</section>
  );
}
