import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import PortfolioFilter from '@/components/PortfolioFilter';

export const metadata: Metadata = {
  title: 'Portfolio — Archistawi Limited',
  description: 'Explore our portfolio of residential, commercial, interior, and urban projects across Africa and beyond.',
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        label="Our Work"
        title="Project<br/>Portfolio"
        sub="A selection of completed projects that demonstrate the breadth and depth of our architectural capabilities."
        bgImage="https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="portfolio-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '24px', paddingBottom: '40px' }}>
            <div>
              <span className="section-label">Selected Works</span>
              <h2 className="section-title">Spaces We Have Shaped</h2>
            </div>
            <p style={{ fontSize: '.92rem', color: 'var(--gray)', maxWidth: '340px', textAlign: 'right', lineHeight: '1.8' }}>
              Each project reflects a unique conversation between client, site, and the timeless principles of good design.
            </p>
          </div>

          {/* Filter + Grid (client component) */}
          <PortfolioFilter />

          <ScrollReveal>
            <div style={{ textAlign: 'center', marginTop: '70px' }}>
              <p style={{ fontSize: '.9rem', color: 'var(--gray)', marginBottom: '20px' }}>
                Have a project in mind? We would love to hear about it.
              </p>
              <Link href="/contact" className="btn btn-dark">
                Request a Consultation <span className="btn-arrow">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-inner">
          <div>
            <h2>Your Project Could<br />Be Next</h2>
            <p>
              Join the growing list of clients who have trusted Archistawi to realise their
              architectural vision — beautifully and professionally.
            </p>
          </div>
          <Link href="/contact" className="btn btn-dark" style={{ whiteSpace: 'nowrap' }}>
            Begin Your Project <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
