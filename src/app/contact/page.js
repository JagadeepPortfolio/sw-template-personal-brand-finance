'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    time: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hi Vikram, I'm interested in a consultation.`,
      ``,
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
    ];
    if (formData.email) lines.push(`Email: ${formData.email}`);
    if (formData.service) lines.push(`Service: ${formData.service}`);
    if (formData.time) lines.push(`Preferred time: ${formData.time}`);
    if (formData.message) lines.push(``, `Message: ${formData.message}`);

    const text = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/919876512340?text=${text}`, '_blank');
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-[80px] pb-16">
        <div className="container-vr">
          <p className="sec-label rv">Let&apos;s Talk</p>
          <h1 className="rv max-w-[700px] mb-4">
            Your first consultation is free. No obligations. No product pitches.
          </h1>
          <p className="rv text-text-mid max-w-[520px]">
            30 minutes. We&apos;ll discuss your current situation, your goals, and whether I can help. If we&apos;re a fit, we&apos;ll talk about how to work together. If not, you&apos;ll still leave with clarity.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_340px] gap-12">
            {/* Form */}
            <div className="rv">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-[13px] font-medium text-text mb-1.5">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-[13px] font-medium text-text mb-1.5">
                      Phone Number <span className="text-accent">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-[13px] font-medium text-text mb-1.5">
                    Email <span className="text-text-light">(optional)</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="service" className="block text-[13px] font-medium text-text mb-1.5">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="Life Insurance">Life Insurance</option>
                      <option value="Health Insurance">Health Insurance</option>
                      <option value="Mutual Funds">Mutual Funds</option>
                      <option value="Retirement Planning">Retirement Planning</option>
                      <option value="Tax Planning">Tax Planning</option>
                      <option value="Child Education">Child Education</option>
                      <option value="General Consultation">General Consultation</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-[13px] font-medium text-text mb-1.5">
                      Preferred Time
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors appearance-none"
                    >
                      <option value="">Select a time</option>
                      <option value="Morning 10-12">Morning 10-12</option>
                      <option value="Afternoon 12-3">Afternoon 12-3</option>
                      <option value="Evening 3-7">Evening 3-7</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[13px] font-medium text-text mb-1.5">
                    Message <span className="text-text-light">(optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-[6px] border border-border bg-bg text-text text-[15px] outline-none focus:border-accent transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary self-start mt-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Send via WhatsApp
                </button>
              </form>
            </div>

            {/* Info sidebar */}
            <div className="flex flex-col gap-5">
              <div className="card rv">
                <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-3">Office</p>
                <p className="text-text text-[15px] leading-[1.8]">
                  4th Floor, Krishe Sapphire<br />
                  Jubilee Hills Road No. 36<br />
                  Hyderabad, Telangana 500033
                </p>
              </div>

              <div className="card rv" style={{ transitionDelay: '60ms' }}>
                <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-3">Hours</p>
                <div className="text-[15px] leading-[1.8]">
                  <p className="text-text">Monday &mdash; Friday: 10:00 AM &mdash; 7:00 PM</p>
                  <p className="text-text">Saturday: 10:00 AM &mdash; 2:00 PM <span className="text-text-light">(by appointment)</span></p>
                  <p className="text-text-mid">Sunday: Closed</p>
                </div>
              </div>

              <div className="card rv" style={{ transitionDelay: '120ms' }}>
                <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-3">Reach Me</p>
                <div className="flex flex-col gap-2 text-[15px]">
                  <a href="tel:+919876512340" className="text-text hover:text-accent transition-colors">
                    +91 98765 12340
                  </a>
                  <a href="mailto:vikram@vikramrao.in" className="text-text hover:text-accent transition-colors">
                    vikram@vikramrao.in
                  </a>
                  <a
                    href="https://wa.me/919876512340"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-medium hover:underline"
                  >
                    WhatsApp &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark">
        <div className="container-vr section-vr text-center">
          <div className="rv">
            <h2 className="mb-4">Prefer to just call?</h2>
            <p className="text-cream/50 max-w-[400px] mx-auto mb-8">
              I pick up during office hours. If I miss your call, I&apos;ll call back within 2 hours.
            </p>
            <a href="tel:+919876512340" className="btn-primary">
              Call +91 98765 12340
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
