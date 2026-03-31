import Link from 'next/link';
import FlipCard from '@/components/FlipCard';
import ScrollSlideImage from '@/components/ScrollSlideImage';

export const metadata = {
  title: 'About',
  description: 'Vikram Rao — Certified Financial Planner with 12+ years of experience in Hyderabad. SEBI Registered Investment Adviser, fee-only advisory.',
};

const certifications = [
  { name: 'Certified Financial Planner (CFP)', body: 'FPSB India', year: '2017' },
  { name: 'SEBI Registered Investment Adviser', body: 'SEBI (INA000XXXXX)', year: '2018' },
  { name: 'IRDA Licensed Insurance Advisor', body: 'IRDA', year: '2014' },
  { name: 'NISM Mutual Fund Distributor', body: 'NISM', year: '2015' },
  { name: 'AMFI Registered Distributor', body: 'AMFI (ARN-XXXXXX)', year: '2015' },
];

const timeline = [
  { year: '2014', event: 'Started career at ICICI Prudential, Hyderabad' },
  { year: '2015', event: 'AMFI & NISM certified — began mutual fund advisory' },
  { year: '2017', event: 'Earned CFP certification — pivoted from selling to advising' },
  { year: '2018', event: 'Registered with SEBI as fee-only investment adviser' },
  { year: '2020', event: 'Crossed 500 families served during COVID market recovery' },
  { year: '2023', event: '\u20B9100 Cr+ in client assets under advisory' },
  { year: '2025', event: '800+ families, 96% retention rate' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[80px] pb-16">
        <div className="container-vr">
          <p className="sec-label rv">About Vikram</p>
          <h1 className="rv max-w-[700px]">
            I didn&apos;t start in finance. I started with a question.
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Desktop — sticky flip card */}
            <div className="hidden md:block sticky top-[80px]">
              <FlipCard
                imageSrc="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=80"
                imageAlt="Vikram Rao"
                className="aspect-[3/4] w-full"
              />
            </div>
            {/* Mobile — scroll slide in/out */}
            <ScrollSlideImage
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=80"
              alt="Vikram Rao"
              className="md:hidden"
            />

            <div>
              <div className="rv">
                <p className="text-text-mid leading-[1.8] mb-6">
                  I began my career at ICICI Prudential in 2014, selling insurance policies door-to-door in Hyderabad. I was good at it. But I noticed something that bothered me — most families I met already had 3-4 policies they didn&apos;t understand and none of the coverage they actually needed.
                </p>
              </div>
              <div className="rv">
                <p className="text-text-mid leading-[1.8] mb-6">
                  In 2017, I got my CFP certification and decided to switch from selling to advising. I registered with SEBI as a fee-only investment adviser, which means I earn from advisory fees — not commissions on products I recommend. That one decision changed everything.
                </p>
              </div>
              <div className="rv">
                <p className="text-text-mid leading-[1.8] mb-6">
                  Today, I work with over 800 families across Hyderabad — IT professionals, doctors, business owners, and NRIs. My approach is simple: understand your life first, then build the money strategy around it.
                </p>
              </div>
              <div className="rv">
                <p className="text-text-mid leading-[1.8] mb-10">
                  I don&apos;t sell dreams of 25% returns. I don&apos;t push products. I give you a clear, honest plan and help you stick to it.
                </p>
              </div>

              {/* Philosophy quote */}
              <div className="rv border-l-2 border-accent pl-6 mb-10">
                <p className="quote-text text-[1.4rem]">
                  &ldquo;Your financial plan should be as unique as your fingerprint.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-vr">
        <div className="container-vr">
          <div className="rv">
            <p className="sec-label">Credentials</p>
            <h2 className="mb-10">Certifications &amp; Registrations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <div key={cert.name} className="card rv flex items-start gap-4" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[15px] text-text">{cert.name}</p>
                  <p className="text-text-mid text-[13px]">{cert.body}</p>
                  <p className="text-text-light text-[12px] mt-0.5">Since {cert.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="rv">
            <p className="sec-label">Journey</p>
            <h2 className="mb-12">The path so far</h2>
          </div>

          <div className="max-w-[600px]">
            {timeline.map((item, i) => (
              <div key={item.year} className="rv flex gap-6 mb-8 last:mb-0" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-accent flex-shrink-0 mt-1.5" />
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                </div>
                <div className="pb-8">
                  <p className="text-accent font-semibold text-[13px] tracking-[0.05em] mb-1">{item.year}</p>
                  <p className="text-text-mid text-[15px] leading-relaxed">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark">
        <div className="container-vr section-vr text-center">
          <div className="rv">
            <h2 className="mb-4">Want to work together?</h2>
            <p className="text-cream/50 max-w-[400px] mx-auto mb-8">
              Book a free 30-minute consultation. No obligations, no product pitches.
            </p>
            <a
              href="https://wa.me/919876512340?text=Hi%20Vikram%2C%20I%E2%80%99m%20interested%20in%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
