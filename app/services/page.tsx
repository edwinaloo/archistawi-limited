import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata: Metadata = {
  title: 'Services — Archistawi Limited',
  description: 'Explore our full range of architectural services — from design and interiors to urban planning and project management.',
};

const SERVICES = [
  {
    icon: 'fas fa-drafting-compass',
    title: 'Architectural Design',
    img: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=700&q=80',
    desc: 'Our flagship service encompasses the complete design lifecycle — from site analysis and concept exploration through to technical documentation and regulatory approvals. Every decision is guided by your brief and informed by our deep knowledge of materials, structure, and environment.',
    features: ['Feasibility studies & site analysis', 'Concept and schematic design', 'Design development & detailing', 'Construction documentation', 'Statutory approvals & permits'],
  },
  {
    icon: 'fas fa-couch',
    title: 'Interior Design',
    img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=700&q=80',
    desc: 'Great interiors are more than beautiful rooms — they are curated environments that shape mood, experience, and daily life. Our interior designers collaborate closely with you to create spaces that are as functionally efficient as they are visually captivating.',
    features: ['Space planning & layout', 'Material & finish selection', 'Custom furniture design', 'Lighting design', 'Art & accessories curation'],
  },
  {
    icon: 'fas fa-city',
    title: 'Urban & Master Planning',
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=700&q=80',
    desc: 'We plan communities and urban environments that are vibrant, sustainable, and designed for the long term. Our urban planners work across scales — from mixed-use neighbourhood blocks to large-scale master development frameworks.',
    features: ['Master development plans', 'Land-use zoning studies', 'Infrastructure planning', 'Sustainable urbanism', 'Community engagement'],
  },
  {
    icon: 'fas fa-tasks',
    title: 'Project Management',
    img: 'https://images.unsplash.com/photo-1574691250077-03a929faece5?auto=format&fit=crop&w=700&q=80',
    desc: 'We act as your trusted representative on site, ensuring the design intent is faithfully realised throughout the construction process. Our project managers coordinate contractors, consultants, and suppliers to deliver projects on time and within budget.',
    features: ['Tender & procurement management', 'Contractor selection & briefing', 'Site supervision & quality control', 'Cost monitoring & reporting', 'Practical completion & handover'],
  },
  {
    icon: 'fas fa-cube',
    title: '3D Visualisation & Rendering',
    img: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=700&q=80',
    desc: 'Before a single brick is laid, we bring your project to life through photorealistic renderings and immersive visualisations. These powerful communication tools help you experience, refine, and present your design with complete confidence.',
    features: ['Photorealistic exterior renders', 'Interior 3D visualisations', 'Animated walkthroughs', 'Virtual reality presentations', 'Scale model production'],
  },
  {
    icon: 'fas fa-tools',
    title: 'Renovation & Restoration',
    img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=700&q=80',
    desc: 'Breathing new life into existing structures requires a sensitive and skilled approach. We specialise in the transformation of residential, commercial, and heritage buildings — preserving what matters while introducing the contemporary upgrades that modern living demands.',
    features: ['Condition assessment & audit', 'Adaptive reuse design', 'Heritage building conservation', 'Structural refurbishment', 'Energy efficiency upgrades'],
  },
];

const WHY = [
  { icon: 'fas fa-globe-africa', title: 'Global Reach', desc: 'A Nairobi-based practice with an international portfolio spanning 15+ countries across Africa, Europe, and the Middle East.' },
  { icon: 'fas fa-award', title: 'Award-Winning Design', desc: 'Our work has been recognised by leading architectural bodies for excellence in sustainable and contextual design.' },
  { icon: 'fas fa-leaf', title: 'Sustainable Practice', desc: 'We integrate passive design principles, renewable systems, and responsible material selection into every project we undertake.' },
  { icon: 'fas fa-handshake', title: 'Client-Centred', desc: 'We listen first, design second. Our process is built around you — your lifestyle, your aspirations, and your long-term wellbeing.' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="Our Expertise"
        title="Architectural<br/>Services"
        sub="A comprehensive suite of design services, delivered with precision, passion, and an unwavering commitment to excellence."
        bgImage="https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=1920&q=80"
      />

      {/* Intro */}
      <section className="section" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <ScrollReveal>
              <span className="section-label">What We Do</span>
              <h2 className="section-title">Expertise That Spans Every Scale</h2>
              <p className="section-sub">
                From intimate private residences to large-scale urban developments, Archistawi Limited
                offers an integrated range of architectural and design services. Our multidisciplinary
                team ensures a seamless experience from first sketch to final handover.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={2} className="" >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                {[
                  { n: '6', label: 'Core Services', dark: false },
                  { n: '15+', label: 'Countries', dark: true },
                  { n: '150+', label: 'Projects', dark: true },
                  { n: '18', label: 'Years Active', dark: false },
                ].map(item => (
                  <div key={item.label} style={{ background: item.dark ? 'var(--dark)' : 'var(--cream)', padding: '28px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--gold)', fontWeight: 500 }}>{item.n}</div>
                    <div style={{ fontSize: '.72rem', letterSpacing: '.15em', textTransform: 'uppercase', color: item.dark ? 'rgba(255,255,255,.45)' : 'var(--gray)', marginTop: '6px' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="srv-full">
        <div className="container">
          <div className="srv-full-grid">
            {SERVICES.map((s, i) => (
              <ScrollReveal key={s.title} delay={((i % 3) + 1) as 1|2|3} className="srv-full-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt={s.title} className="srv-full-img" />
                <div className="srv-full-body">
                  <div className="srv-icon"><i className={s.icon} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="srv-features">
                    {s.features.map(f => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section section--cream process">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '560px', margin: '0 auto' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Our Approach</span>
            <h2 className="section-title">From Vision to Reality</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Our structured process has been refined over 18 years to ensure every project benefits from clarity, creativity, and control at every stage.
            </p>
          </div>
          <div className="process-steps">
            {[
              { n: '01', t: 'Discovery & Consultation', d: 'We begin with an in-depth consultation to understand your goals, timelines, budget, and the unique context of your project site.' },
              { n: '02', t: 'Concept & Ideation', d: 'Our design team develops compelling concepts that explore spatial possibilities, respond to brief requirements, and inspire conversation.' },
              { n: '03', t: 'Design & Documentation', d: 'Concepts are refined and developed into complete architectural documentation packages ready for approval and tender.' },
              { n: '04', t: 'Delivery & Handover', d: 'We supervise construction through to practical completion, ensuring every detail meets our exacting standards before handing over to you.' },
            ].map((step, i) => (
              <ScrollReveal key={step.n} delay={(i + 1) as 1|2|3|4} className="process-step">
                <div className="step-circle">{step.n}</div>
                <h4>{step.t}</h4>
                <p>{step.d}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
            <ScrollReveal>
              <span className="section-label">Why Archistawi</span>
              <h2 className="section-title">Built on Trust,<br />Driven by Design</h2>
              <p className="section-sub">
                We bring together an exceptional team of architects, designers, engineers, and planners who share a single purpose — to create spaces that exceed expectations.
              </p>
              <Link href="/contact" className="btn btn-dark" style={{ marginTop: '28px' }}>
                Start a Conversation <span className="btn-arrow">→</span>
              </Link>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              <div className="why-grid">
                {WHY.map(w => (
                  <div key={w.title} className="why-card">
                    <div className="why-icon"><i className={w.icon} /></div>
                    <h4>{w.title}</h4>
                    <p>{w.desc}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-inner">
          <div>
            <h2>Let&apos;s Discuss<br />Your Project</h2>
            <p>Our team is available for consultations both in Nairobi and virtually with clients worldwide.</p>
          </div>
          <Link href="/contact" className="btn btn-dark" style={{ whiteSpace: 'nowrap' }}>
            Request a Quote <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
