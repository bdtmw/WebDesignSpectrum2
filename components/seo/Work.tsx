import PortfolioGrid from '@/components/shared/PortfolioGrid';

export default function Work() {
  return (
    <>
<section className="section bg-soft" id="work">
  <div className="container">
    <div className="proj-head">
      <div><span className="label">Results</span><h2 className="section-title">SEO-friendly websites we've built</h2></div>
      <a href="/portfolio" className="btn btn-dark">View Full Portfolio <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a>
    </div>
    <PortfolioGrid />
  </div>
</section>
    </>
  );
}
