import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import StatCounter from '@/components/StatCounter';

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="hero" id="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-location">
            <span className="hero-pin" />
            Based in Nairobi, Kenya &nbsp;·&nbsp; Serving Clients Worldwide
          </div>
          <div className="hero-label">Architecture &amp; Design Excellence</div>
          <h1 className="hero-title">
            Crafting Spaces<br />
            That <em>Inspire</em><br />
            And Endure.
          </h1>
          <p className="hero-desc">
            From concept to completion, we design architectural spaces that reflect your vision,
            embody precision, and leave a lasting impression on every landscape they inhabit.
          </p>
          <div className="hero-actions">
            <Link href="/contact" className="btn btn-gold">
              Request a Consultation <span className="btn-arrow">→</span>
            </Link>
            <Link href="/portfolio" className="btn btn-outline-w">
              View Our Work <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
        <div className="hero-scroll">
          <span className="scroll-text">Scroll</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="about">
        <div className="container">
          <div className="about-wrap">
            <ScrollReveal className="about-img-wrap">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
                alt="Archistawi design studio"
                className="about-img"
              />
              <div className="about-img-border" />
              <div className="about-badge">
                <span className="badge-num">18</span>
                <span className="badge-txt">Years of<br />Excellence</span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={2} className="about-text">
              <span className="section-label">About Archistawi</span>
              <h2 className="section-title">Where Architecture<br />Meets Vision</h2>
              <blockquote className="about-quote">
                &ldquo;We believe every structure tells a story. Our responsibility is to ensure that story is beautiful, purposeful, and enduring.&rdquo;
              </blockquote>
              <p>
                Founded in Nairobi, Kenya, Archistawi Limited has grown into a globally recognised
                architectural practice. We combine deep local expertise with an international design
                perspective, delivering spaces that transcend the ordinary and honour the extraordinary.
              </p>
              <p>
                Whether your project is a private residence in the Kenyan highlands, a corporate
                headquarters in East Africa, or a landmark development on another continent, our team
                brings the same unwavering commitment to craft, culture, and client vision.
              </p>
              <Link href="/services" className="about-link">Explore Our Services</Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES PREVIEW ═══ */}
      <section className="services-prev">
        <div className="container">
          <div className="srv-header">
            <div>
              <span className="section-label">What We Offer</span>
              <h2 className="section-title">Our Core Services</h2>
            </div>
            <Link href="/services" className="btn btn-dark">All Services <span className="btn-arrow">→</span></Link>
          </div>
          <div className="srv-grid">
            {[
              { num: '01', title: 'Architectural Design', desc: 'Full-spectrum design from initial concept through detailed construction documentation, ensuring every decision serves both form and function.', img: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=700&q=80', delay: 1 },
              { num: '02', title: 'Interior Design', desc: 'Thoughtfully curated interiors that balance aesthetics, comfort, and character — transforming every room into a refined living experience.', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80', delay: 2 },
              { num: '03', title: 'Urban & Master Planning', desc: 'Strategic land-use planning and urban development frameworks that create liveable, sustainable, and future-ready communities.', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=700&q=80', delay: 3 },
              { num: '04', title: 'Project Management', desc: 'Expert oversight of design intent from groundbreaking to handover, coordinating every stakeholder to deliver on time and on budget.', img: 'https://images.unsplash.com/photo-1574691250077-03a929faece5?auto=format&fit=crop&w=700&q=80', delay: 4 },
            ].map(s => (
              <ScrollReveal key={s.num} delay={s.delay as 1|2|3|4} className="srv-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.title} className="srv-card-img" />
                <div className="srv-card-body">
                  <p className="srv-num">{s.num}</p>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link href="/services" className="srv-link">Learn More</Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { target: 150, sup: '+', label: 'Projects Completed' },
              { target: 15,  sup: '+', label: 'Countries Served' },
              { target: 18,  sup: '',  label: 'Years of Experience' },
              { target: 98,  sup: '%', label: 'Client Satisfaction' },
            ].map(s => (
              <div key={s.label} className="stat-item">
                <div className="stat-num">
                  <StatCounter target={s.target} />
                  {s.sup && <sup>{s.sup}</sup>}
                </div>
                <p className="stat-lbl">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURED PROJECT ═══ */}
      <section className="featured">
        <div className="featured-bg" />
        <div className="featured-content">
          <span className="featured-type">Featured Project</span>
          <h2>Kiambu Ridge<br />Private Residence</h2>
          <p>
            A striking contemporary home set against the rolling hills of Kiambu, designed to
            harmonise with its landscape while embodying the highest standards of modern living.
            Natural stone, glass, and steel converge in a statement of architectural refinement.
          </p>
          <div className="featured-meta">
            <span><strong>Location</strong> Kiambu, Kenya</span>
            <span><strong>Year</strong> 2024</span>
            <span><strong>Type</strong> Residential</span>
          </div>
          <Link href="/portfolio" className="btn btn-gold">
            View Portfolio <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>

      {/* ═══ PROCESS ═══ */}
      <section className="section process">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>How We Work</span>
            <h2 className="section-title">Our Design Process</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Every great building begins with a conversation. Our structured four-stage process
              ensures your vision is realised with precision and care.
            </p>
          </div>
          <div className="process-steps">
            {[
              { n: '01', title: 'Discovery & Consultation', desc: 'We listen deeply to understand your vision, lifestyle, budget, and the unique context of your project site before a single line is drawn.' },
              { n: '02', title: 'Concept & Ideation', desc: 'Our design team develops compelling concepts that explore spatial possibilities and respond to your brief.' },
              { n: '03', title: 'Design & Documentation', desc: 'Refined designs are translated into complete architectural documentation packages ready for approval and tender.' },
              { n: '04', title: 'Construction & Handover', desc: 'We provide expert supervision through to practical completion, ensuring every detail meets our exacting standards.' },
            ].map((step, i) => (
              <ScrollReveal key={step.n} delay={(i + 1) as 1|2|3|4} className="process-step">
                <div className="step-circle">{step.n}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section testimonials">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <span className="section-label">Client Voices</span>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>What Our Clients Say</h2>
            </div>
            <Link href="/contact" className="btn btn-outline-w">Work With Us <span className="btn-arrow">→</span></Link>
          </div>
          <div className="testi-grid">
            {[
              { text: '"Archistawi transformed our vision into a home we are deeply proud of. Their attention to detail, cultural sensitivity, and professionalism throughout the entire project was exceptional."', name: 'David Ngugi', role: 'Homeowner — Karen, Nairobi', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&q=80' },
              { text: '"Our new Westlands head office has become a landmark. Archistawi understood both our brand identity and our operational requirements, and delivered a workspace that genuinely inspires."', name: 'Patricia Mwangi', role: 'Chief Executive — TechVentures Ltd', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&q=80' },
              { text: '"Engaging Archistawi from Dubai was entirely seamless. Their communication was impeccable, their design sensibility world-class, and the final result surpassed every expectation."', name: 'Robert Thompson', role: 'Property Investor — Dubai, UAE', img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=80&q=80' },
            ].map((t, i) => (
              <ScrollReveal key={t.name} delay={(i + 1) as 1|2|3} className="testi-card">
                <p className="testi-text">{t.text}</p>
                <div className="testi-author">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt={t.name} className="testi-avatar" />
                  <div>
                    <p className="testi-name">{t.name}</p>
                    <p className="testi-role">{t.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section className="cta-banner">
        <div className="cta-inner">
          <div>
            <h2>Ready to Transform<br />Your Space?</h2>
            <p>
              Whether you are planning a new build, a renovation, or an interior transformation,
              we are ready to bring your vision to life — wherever in the world you are.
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
