import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Request — Archistawi Limited',
  description: 'Request architectural services or get in touch with Archistawi Limited. We serve clients globally from our Nairobi, Kenya office.',
};

const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=36.74%2C-1.35%2C36.90%2C-1.23&layer=mapnik&marker=-1.2921%2C36.8219';

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Get In Touch"
        title="Contact &amp;<br/>Request Services"
        sub="We welcome enquiries from clients across Nairobi, Kenya, Africa, and the rest of the world. Let's start a conversation."
        bgImage="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1920&q=80"
      />

      {/* About section */}
      <section className="section section--cream">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <ScrollReveal>
              <span className="section-label">Who We Are</span>
              <h2 className="section-title">Rooted in Nairobi,<br />Reaching the World</h2>
              <p className="section-sub" style={{ marginBottom: '20px' }}>
                Archistawi Limited was founded in 2007 in Nairobi, Kenya, with a singular ambition —
                to build an architectural practice that combines the richness of African design heritage
                with global standards of excellence.
              </p>
              <p style={{ fontSize: '.92rem', color: 'var(--gray)', lineHeight: '1.9', maxWidth: '540px' }}>
                Over 18 years, we have grown from a boutique studio into a multidisciplinary team of
                over 40 professionals, including architects, interior designers, urban planners, and
                project managers. Our clients range from private homeowners and property developers to
                corporations, governments, and international organisations.
              </p>
              <p style={{ fontSize: '.92rem', color: 'var(--gray)', lineHeight: '1.9', maxWidth: '540px', marginTop: '16px' }}>
                We believe in long-term client relationships built on transparency, trust, and
                exceptional results. Regardless of the scale or location of your project, you can
                expect the same level of dedication and rigour that has earned us our reputation.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={2}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1503708928676-1cb796a0891e?auto=format&fit=crop&w=900&q=80"
                alt="Archistawi design team"
                style={{ width: '100%', height: '480px', objectFit: 'cover' }}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="contact-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '580px', margin: '0 auto 60px' }}>
            <span className="section-label" style={{ justifyContent: 'center' }}>Request a Service</span>
            <h2 className="section-title">Tell Us About Your Project</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              Whether you are in Nairobi or anywhere in the world, our team is ready to assist.
              Complete the form below and we will respond within 24 hours.
            </p>
          </div>

          <div className="contact-grid">
            {/* Info */}
            <ScrollReveal className="contact-info-col">
              <h3>Get In Touch</h3>
              <p>
                We are always delighted to discuss new projects. Whether you have a detailed brief
                or simply an idea, we are happy to guide you through the next steps.
              </p>

              {[
                { icon: 'fas fa-map-marker-alt', label: 'Our Office', text: 'Upper Hill, Off Elgeyo Marakwet Road\nNairobi, 00100, Kenya' },
                { icon: 'fas fa-phone-alt', label: 'Telephone', text: '+254 700 123 456\n+254 20 123 4567' },
                { icon: 'fas fa-envelope', label: 'Email', text: 'info@archistawi.com\nprojects@archistawi.com' },
                { icon: 'fas fa-clock', label: 'Office Hours', text: 'Monday – Friday: 8:00 AM – 6:00 PM EAT\nSaturday: 9:00 AM – 1:00 PM EAT' },
                { icon: 'fas fa-globe', label: 'International Clients', text: 'We conduct virtual consultations with clients worldwide. Contact us to schedule a video meeting at a time that suits your time zone.' },
              ].map(d => (
                <div key={d.label} className="c-detail">
                  <div className="c-icon"><i className={d.icon} /></div>
                  <div>
                    <strong>{d.label}</strong>
                    <p style={{ whiteSpace: 'pre-line' }}>{d.text}</p>
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '32px' }}>
                <p style={{ fontSize: '.72rem', fontWeight: 600, letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--dark)', marginBottom: '14px' }}>Follow Our Work</p>
                <div style={{ display: 'flex', gap: '12px' }}>
                  {['fab fa-instagram', 'fab fa-linkedin-in', 'fab fa-pinterest-p', 'fab fa-x-twitter'].map(icon => (
                    <a key={icon} href="#" style={{ width: '40px', height: '40px', border: '1px solid #ddd', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gray)', fontSize: '.85rem', transition: 'var(--ease)' }}>
                      <i className={icon} />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Form */}
            <ScrollReveal delay={2} className="contact-form-wrap">
              <h3>Request a Consultation</h3>
              <p>Complete the form below and one of our team members will be in touch shortly.</p>
              <ContactForm />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="map-section">
        <iframe
          src={MAP_SRC}
          title="Archistawi Limited — Nairobi Office Location"
          loading="lazy"
          allowFullScreen
        />
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="cta-inner">
          <div>
            <h2>Serving Clients<br />Across the Globe</h2>
            <p>
              Our Nairobi-based team works seamlessly with clients in Africa, Europe, the Middle East,
              and beyond — bringing world-class architectural expertise to every corner of the world.
            </p>
          </div>
          <Link href="/portfolio" className="btn btn-dark" style={{ whiteSpace: 'nowrap' }}>
            View Our Portfolio <span className="btn-arrow">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
