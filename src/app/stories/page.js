export const metadata = {
  title: 'Client Stories',
  description: 'Real families, real outcomes. Read how Vikram Rao has helped 800+ families in Hyderabad with insurance, investing, and financial planning.',
};

const stories = [
  {
    headline: 'Vikram helped us see beyond LIC policies.',
    name: 'Priya & Suresh Nair',
    role: 'IT Professionals, Gachibowli',
    outcome: 'Premium reduced 40%, coverage increased 5x',
    quote:
      "We had 6 LIC policies and zero mutual fund exposure. Vikram restructured everything — now we have proper term cover, a balanced portfolio, and our SIPs are on track for our daughter's education fund. We wish we'd found him 10 years earlier.",
  },
  {
    headline: 'Finally, advice I can trust without worrying about commissions.',
    name: 'Rahul Sharma',
    role: 'Business Owner, Banjara Hills',
    outcome: 'Saved \u20B94.2L in year one',
    quote:
      "Every advisor I met was pushing products. Vikram charges a flat fee and recommends what's actually right. He saved me \u20B94.2 lakhs in unnecessary premium in the first year itself. His quarterly reviews are thorough and he never tries to sell me anything.",
  },
  {
    headline: "Our retirement plan went from 'someday' to a real number.",
    name: 'Dr. Meena & Rajesh Kulkarni',
    role: 'Doctors, Jubilee Hills',
    outcome: '\u20B93.8 Cr retirement plan in place',
    quote:
      "We're both 48 and had no retirement plan. Vikram calculated we needed \u20B93.8 Cr, built a 12-year SIP ladder, and reviews it every quarter. For the first time, retirement feels achievable.",
  },
  {
    headline: 'He told me NOT to buy the policy I came in asking about.',
    name: 'Ananya Reddy',
    role: 'Software Engineer, HITEC City',
    outcome: 'Cancelled ULIP, saving \u20B925,000/year',
    quote:
      "I went to Vikram to buy a specific ULIP plan my colleague recommended. He spent 30 minutes showing me why it was wrong for my situation and recommended a term plan + SIP combination that costs less and grows more. That honesty earned my trust for life.",
  },
  {
    headline: 'Our NRI tax situation was a mess. Vikram untangled it.',
    name: 'Karthik & Deepa Iyer',
    role: 'NRIs (US-based, Hyderabad property)',
    outcome: 'Optimized India-US tax + NRE/NRO strategy',
    quote:
      "Managing investments across India and the US was a nightmare. Vikram understood both tax systems, restructured our India portfolio, and set up a clear annual review process. Worth every rupee of his fee.",
  },
];

export default function StoriesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[80px] pb-16">
        <div className="container-vr">
          <p className="sec-label rv">Client Stories</p>
          <h1 className="rv max-w-[600px] mb-4">Real families. Real outcomes.</h1>
          <p className="rv text-text-mid max-w-[480px]">
            I don&apos;t share names without permission, but these are real stories from real clients. The numbers are accurate. The relief is genuine.
          </p>
        </div>
      </section>

      {/* Stories */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="flex flex-col gap-6">
            {stories.map((story, i) => (
              <div key={story.name} className="card rv !p-8 md:!p-10" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8 items-start">
                  <div>
                    <h3 className="mb-4">&ldquo;{story.headline}&rdquo;</h3>
                    <p className="text-text-mid text-[15px] leading-[1.8] mb-6">
                      {story.quote}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <span className="text-accent font-bold text-[14px]">
                          {story.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-[15px] text-text">{story.name}</p>
                        <p className="text-text-mid text-[13px]">{story.role}</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-bg rounded-[12px] p-5 border border-border">
                    <p className="text-[12px] font-medium tracking-[0.1em] uppercase text-accent mb-2">
                      Outcome
                    </p>
                    <p className="font-semibold text-text text-[15px]">{story.outcome}</p>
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
            <h2 className="mb-4">Your story could be next.</h2>
            <p className="text-cream/50 max-w-[400px] mx-auto mb-8">
              Start with a free consultation. No obligations, no product pitches.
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
