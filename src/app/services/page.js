import Link from 'next/link';

export const metadata = {
  title: 'Services',
  description: 'Fee-only financial planning services: life insurance, health insurance, mutual funds, retirement planning, tax-saving investments, child education planning.',
};

const services = [
  {
    title: 'Life Insurance Planning',
    problem: "Most families have 3-4 policies worth \u20B910-15 lakhs total — barely enough to cover a year of expenses. Meanwhile, they're paying \u20B940,000-60,000/year in premiums for plans that mix insurance with investment.",
    solution: "I assess your family's actual coverage need (typically 15-20x annual income), recommend pure term insurance at a fraction of the cost, and help you redirect the premium savings into investments that actually grow.",
    who: 'Anyone with dependents — especially if you have home loans, children\'s education ahead, or aging parents.',
  },
  {
    title: 'Health Insurance Advisory',
    problem: '65% of Indian families are either uninsured or dangerously underinsured for health. The ones who have policies often discover the gaps only during hospitalization.',
    solution: 'I review your existing health coverage, identify gaps, and recommend the right combination — family floater, super top-up, critical illness — based on your medical history, family size, and city.',
    who: 'Everyone. Non-negotiable. If you\'re breathing, you need health insurance.',
  },
  {
    title: 'Mutual Fund Investments',
    problem: 'Most people either invest randomly based on tips or avoid equity entirely out of fear. Both approaches destroy wealth.',
    solution: 'I build a diversified portfolio across large-cap, mid-cap, debt, and hybrid funds based on your risk profile and goals. As a SEBI RIA, I recommend direct plans with lower expense ratios — I don\'t earn commissions.',
    who: 'Anyone with a 5+ year horizon who wants their money to work systematically.',
  },
  {
    title: 'Retirement Planning',
    problem: "\"I'll think about it later\" is the most expensive financial decision you'll ever make. A 35-year-old earning \u20B91.5L/month needs roughly \u20B94-5 Cr to retire at 55.",
    solution: 'I calculate your retirement corpus, factor in inflation (7%), expected returns, and your desired lifestyle. Then I build a multi-instrument strategy — NPS, equity MFs, debt — and review it every year.',
    who: "Anyone over 30 who hasn't started (urgent) or anyone over 40 who isn't sure if it's enough.",
  },
  {
    title: 'Tax-Saving Investments',
    problem: 'Every March, people scramble to invest \u20B91.5 lakhs in random 80C products — often locking money in 5-year FDs that yield 5-6% when inflation is 7%.',
    solution: 'I plan your tax-saving investments at the start of the financial year. ELSS for 80C, NPS for 80CCD(1B), health insurance for 80D — structured to maximize both tax savings and actual returns.',
    who: 'Salaried professionals in the 30%+ tax bracket. Business owners with advance tax obligations.',
  },
  {
    title: 'Child Education Planning',
    problem: 'Engineering at a good college costs \u20B915-20 lakhs today. An MBA abroad: \u20B940-60 lakhs. In 15 years, these numbers will double.',
    solution: 'I create goal-based investment plans tied to your child\'s education milestones. Step-up SIPs that increase with your income. The corpus is tracked and adjusted annually.',
    who: 'Parents with children aged 0-12. The earlier you start, the less aggressive you need to be.',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[80px] pb-16">
        <div className="container-vr">
          <p className="sec-label rv">How I Help</p>
          <h1 className="rv max-w-[600px] mb-4">Honest advice. Clear plans. No product pushing.</h1>
          <p className="rv text-text-mid max-w-[480px]">
            Every service starts with understanding your life — your income, your goals, your fears, your timeline. Then we build the strategy.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="flex flex-col gap-8">
            {services.map((service, i) => (
              <div key={service.title} className="card rv !p-8 md:!p-10" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-accent font-bold text-[14px] tracking-[0.05em]">0{i + 1}</span>
                  <div className="w-6 h-px bg-accent" />
                  <h3>{service.title}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-2">The Problem</p>
                    <p className="text-text-mid text-[15px] leading-relaxed">{service.problem}</p>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-2">What I Do</p>
                    <p className="text-text-mid text-[15px] leading-relaxed">{service.solution}</p>
                  </div>
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-2">Who This Is For</p>
                    <p className="text-text-mid text-[15px] leading-relaxed">{service.who}</p>
                  </div>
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
            <h2 className="mb-4">Not sure which service you need?</h2>
            <p className="text-cream/50 max-w-[400px] mx-auto mb-8">
              Start with a free consultation. We&apos;ll figure it out together.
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
