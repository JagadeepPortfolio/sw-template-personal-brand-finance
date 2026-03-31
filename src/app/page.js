import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import StatsCounter from '@/components/StatsCounter';
import FlipCard from '@/components/FlipCard';
import FinalCTA from '@/components/FinalCTA';

const services = [
  {
    title: 'Life Insurance Planning',
    desc: 'Assess your actual coverage need, recommend pure term insurance, and redirect premium savings into investments that grow.',
  },
  {
    title: 'Health Insurance Advisory',
    desc: 'Pick the right health plan — individual, family floater, or super top-up — factoring in your medical history and budget.',
  },
  {
    title: 'Mutual Fund Investments',
    desc: 'Diversified portfolios aligned to your risk appetite and time horizon. SEBI-registered, fee-only advisory. No commission bias.',
  },
  {
    title: 'Retirement Planning',
    desc: 'Calculate your retirement corpus, factor in inflation, and build a multi-instrument strategy with annual reviews.',
  },
  {
    title: 'Tax-Saving Investments',
    desc: 'Structure investments to minimize tax across 80C, 80D, 80CCD, and capital gains — legally and efficiently.',
  },
  {
    title: 'Child Education Planning',
    desc: 'Goal-based investment plans that grow with your child. Step-up SIPs that increase with your income.',
  },
];

const testimonials = [
  {
    quote: 'Vikram helped us see beyond LIC policies. We had 6 policies and zero mutual fund exposure. Now we have proper term cover and a balanced portfolio.',
    name: 'Priya & Suresh Nair',
    role: 'IT Professionals, Gachibowli',
    outcome: 'Premium reduced 40%, coverage increased 5x',
  },
  {
    quote: "Every advisor I met was pushing products. Vikram charges a flat fee and recommends what's actually right. He saved me \u20B94.2 lakhs in unnecessary premium.",
    name: 'Rahul Sharma',
    role: 'Business Owner, Banjara Hills',
    outcome: 'Saved \u20B94.2L in year one',
  },
  {
    quote: "We're both 48 and had no retirement plan. Vikram calculated we needed \u20B93.8 Cr, built a 12-year SIP ladder, and reviews it every quarter.",
    name: 'Dr. Meena & Rajesh Kulkarni',
    role: 'Doctors, Jubilee Hills',
    outcome: '\u20B93.8 Cr retirement plan in place',
  },
];

const insights = [
  {
    title: 'Why Term Insurance Is the Only Life Insurance You Need',
    category: 'Insurance',
    read: '5 min read',
  },
  {
    title: 'The Real Cost of Delaying Your SIP by 5 Years',
    category: 'Investing',
    read: '4 min read',
  },
  {
    title: 'Health Insurance Mistakes I See Every Week',
    category: 'Insurance',
    read: '6 min read',
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsCounter />

      {/* Services */}
      <section className="section-vr">
        <div className="container-vr">
          <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 items-start">
            {/* Left — reverse flip card (back→front on scroll entry) */}
            <div className="hidden md:block sticky top-[100px]">
              <FlipCard
                imageSrc="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&q=80"
                imageAlt="Vikram Rao"
                reverse
                noLoadAnim
                className="aspect-[3/4] w-full"
              />
            </div>

            {/* Right — services content */}
            <div>
              <div className="rv">
                <p className="sec-label">How I Help</p>
                <h2 className="mb-3">Honest advice. Clear plans.</h2>
                <p className="text-text-mid max-w-[480px] mb-12">
                  Every service starts with understanding your life — your income, your goals, your timeline. Then we build the strategy.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {services.map((service, i) => (
                  <div
                    key={service.title}
                    className="card rv"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <h4 className="mb-2">{service.title}</h4>
                    <p className="text-text-mid text-[15px] leading-relaxed">{service.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rv mt-10 text-center">
                <Link href="/services" className="btn-ghost">
                  View All Services &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rv">
              <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                  alt="Vikram Rao in office"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="rv" style={{ transitionDelay: '100ms' }}>
              <p className="sec-label">About Vikram</p>
              <h2 className="mb-5">I didn&apos;t start in finance. I started with a question.</h2>
              <p className="text-text-mid leading-relaxed mb-4">
                Why does everyone sell insurance but nobody explains it? In 2017, I stopped selling and started advising. I registered with SEBI as a fee-only adviser — which means I earn from advisory fees, not commissions.
              </p>
              <p className="text-text-mid leading-relaxed mb-6">
                Today, I work with over 800 families across Hyderabad. My approach is simple: understand your life first, then build the money strategy around it.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {['CFP Certified', 'SEBI RIA', 'IRDA Licensed', 'NISM Certified'].map((badge) => (
                  <span key={badge} className="badge">{badge}</span>
                ))}
              </div>
              <Link href="/about" className="btn-ghost">
                Read Full Story &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client Stories */}
      <section className="section-vr">
        <div className="container-vr">
          <div className="rv">
            <p className="sec-label">Client Stories</p>
            <h2 className="mb-3">Real families. Real outcomes.</h2>
            <p className="text-text-mid max-w-[480px] mb-12">
              I don&apos;t share names without permission, but these are real stories from real clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="card rv flex flex-col"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <p className="quote-text flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-[15px] text-text">{t.name}</p>
                  <p className="text-text-mid text-[13px]">{t.role}</p>
                  <p className="text-accent text-[12px] font-medium mt-1">{t.outcome}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="rv mt-10 text-center">
            <Link href="/stories" className="btn-ghost">
              Read More Stories &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Insights Preview */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="rv">
            <p className="sec-label">Insights</p>
            <h2 className="mb-3">Plain-English Thoughts on Money</h2>
            <p className="text-text-mid max-w-[480px] mb-12">
              No jargon, no clickbait. Just honest perspectives on insurance, investing, and financial planning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {insights.map((article, i) => (
              <div
                key={article.title}
                className="card rv group cursor-pointer"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-accent">{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="text-[11px] text-text-light">{article.read}</span>
                </div>
                <h4 className="group-hover:text-accent transition-colors duration-200">{article.title}</h4>
              </div>
            ))}
          </div>

          <div className="rv mt-10 text-center">
            <Link href="/insights" className="btn-ghost">
              View All Insights &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
}
