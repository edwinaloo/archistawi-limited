import Link from 'next/link';

const MAP_SRC =
  'https://www.openstreetmap.org/export/embed.html?bbox=36.74%2C-1.35%2C36.90%2C-1.23&layer=mapnik&marker=-1.2921%2C36.8219';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <span className="footer-logo-name">Archistawi Limited</span>
          <p className="footer-tagline">
            An award-winning architectural practice rooted in Nairobi, Kenya, delivering spaces
            of enduring beauty and purpose across the globe.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in" /></a>
            <a href="#" aria-label="X / Twitter"><i className="fab fa-x-twitter" /></a>
            <a href="#" aria-label="Pinterest"><i className="fab fa-pinterest-p" /></a>
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
          </div>
        </div>

        {/* Navigation */}
        <div className="footer-col">
          <h5>Navigation</h5>
          <ul className="footer-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/portfolio">Portfolio</Link></li>
            <li><Link href="/contact">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-col">
          <h5>Our Services</h5>
          <ul className="footer-links">
            <li><Link href="/services">Architectural Design</Link></li>
            <li><Link href="/services">Interior Design</Link></li>
            <li><Link href="/services">Urban Planning</Link></li>
            <li><Link href="/services">Project Management</Link></li>
            <li><Link href="/services">3D Visualisation</Link></li>
            <li><Link href="/services">Renovation</Link></li>
          </ul>
        </div>

        {/* Contact + Map */}
        <div className="footer-col">
          <h5>Our Office</h5>
          <div className="footer-contact-item">
            <strong>Addr.</strong>
            Upper Hill, Off Elgeyo Marakwet Road, Nairobi, Kenya
          </div>
          <div className="footer-contact-item">
            <strong>Tel.</strong>+254 700 123 456
          </div>
          <div className="footer-contact-item">
            <strong>Email</strong>info@archistawi.com
          </div>
          <div className="footer-contact-item">
            <strong>Hours</strong>Mon – Fri, 8:00 AM – 6:00 PM EAT
          </div>
          <div className="footer-map-wrap">
            <iframe src={MAP_SRC} title="Archistawi Office — Nairobi" loading="lazy" />
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">© 2025 Archistawi Limited. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
