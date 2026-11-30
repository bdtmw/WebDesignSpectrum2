import PortfolioGrid from '@/components/shared/PortfolioGrid';

export default function Portfolio() {
  return (
    <>
<section className="section bg-soft" id="work">
  <div className="container">
    <div className="proj-head">
      <div><span className="label">Portfolio</span><h2 className="section-title">Small business websites<br />we've built</h2></div>
      <div className="filters" role="tablist" aria-label="Filter projects">
        <button className="active" data-filter="all" role="tab" aria-selected="true">All</button>
        <button data-filter="web" role="tab" aria-selected="false">Websites</button>
        <button data-filter="shop" role="tab" aria-selected="false">Ecommerce</button>
        
      </div>
    </div>
    <PortfolioGrid />
    <div className="center"><a href="/portfolio" className="btn btn-dark">View Full Portfolio <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a></div>
  </div>
</section>
    </>
  );
}
