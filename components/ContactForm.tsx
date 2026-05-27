'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <div className="success-icon">✓</div>
        <h3>Message Received</h3>
        <p>
          Thank you for reaching out to Archistawi Limited.<br />
          A member of our team will contact you within <strong>24 hours</strong> to discuss your project.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">First Name *</label>
          <input type="text" id="firstName" name="firstName" placeholder="e.g. James" required />
        </div>
        <div className="form-group">
          <label htmlFor="lastName">Last Name *</label>
          <input type="text" id="lastName" name="lastName" placeholder="e.g. Kariuki" required />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input type="tel" id="phone" name="phone" placeholder="+254 700 000 000" />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="country">Country / Location *</label>
        <input type="text" id="country" name="country" placeholder="e.g. Nairobi, Kenya" required />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="service">Service Required *</label>
          <select id="service" name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            <option>Architectural Design</option>
            <option>Interior Design</option>
            <option>Urban &amp; Master Planning</option>
            <option>Project Management</option>
            <option>3D Visualisation &amp; Rendering</option>
            <option>Renovation &amp; Restoration</option>
            <option>Full Project (Multiple Services)</option>
            <option>General Enquiry</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="budget">Estimated Budget</label>
          <select id="budget" name="budget" defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Below KES 5 Million</option>
            <option>KES 5M – 20M</option>
            <option>KES 20M – 50M</option>
            <option>KES 50M – 100M</option>
            <option>Above KES 100M</option>
            <option>To Be Discussed</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="timeline">Preferred Timeline</label>
        <select id="timeline" name="timeline" defaultValue="">
          <option value="" disabled>When would you like to start?</option>
          <option>Immediately (within 1 month)</option>
          <option>Short-term (1–3 months)</option>
          <option>Medium-term (3–6 months)</option>
          <option>Long-term (6+ months)</option>
          <option>Flexible / To Be Discussed</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Project Description *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Please describe your project — type of building, approximate size, site location, and any special requirements or aspirations you have for the design."
          required
        />
      </div>

      <div className="form-group" style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '28px' }}>
        <input
          type="checkbox"
          id="consent"
          name="consent"
          required
          style={{ width: 'auto', marginTop: '3px', flexShrink: 0 }}
        />
        <label
          htmlFor="consent"
          style={{ fontSize: '.82rem', letterSpacing: 0, textTransform: 'none', color: 'var(--gray)', fontWeight: 400 }}
        >
          I agree to allow Archistawi Limited to store and process my personal data for the purpose
          of responding to my enquiry, in accordance with their{' '}
          <Link href="#" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>Privacy Policy</Link>.
        </label>
      </div>

      <button type="submit" className="btn btn-dark" style={{ width: '100%', justifyContent: 'center' }}>
        Submit Request <span className="btn-arrow">→</span>
      </button>
    </form>
  );
}
