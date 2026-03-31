export const metadata = {
  title: 'Insights',
  description: 'Plain-English thoughts on insurance, investing, tax planning, and financial planning from Vikram Rao, Certified Financial Planner.',
};

const articles = [
  {
    title: 'Why Term Insurance Is the Only Life Insurance You Need',
    category: 'Insurance',
    read: '5 min read',
    excerpt: 'Most families are over-insured with wrong products and under-insured where it matters. Here\'s how to fix that in 30 minutes.',
  },
  {
    title: 'The Real Cost of Delaying Your SIP by 5 Years',
    category: 'Investing',
    read: '4 min read',
    excerpt: '\u20B91.4 Cr difference. Same monthly investment. Just 5 years later. The math is brutal.',
  },
  {
    title: 'Health Insurance Mistakes I See Every Week',
    category: 'Insurance',
    read: '6 min read',
    excerpt: 'From choosing the cheapest plan to ignoring sub-limits — these 5 mistakes cost families lakhs during emergencies.',
  },
  {
    title: 'NPS vs PPF vs ELSS: Which One Actually Wins?',
    category: 'Tax Planning',
    read: '7 min read',
    excerpt: 'Spoiler: the answer depends on your tax bracket, age, and when you need the money.',
  },
  {
    title: "What \"Financial Freedom\" Actually Means (It's Not \u20B910 Cr)",
    category: 'Planning',
    read: '5 min read',
    excerpt: "Freedom isn't a number. It's when your passive income covers your monthly expenses. Here's how to calculate yours.",
  },
  {
    title: 'The 5 Questions I Ask Every New Client',
    category: 'Planning',
    read: '3 min read',
    excerpt: 'Before I look at a single policy or statement, I ask these questions. Your answers tell me more than any portfolio ever could.',
  },
];

export default function InsightsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[80px] pb-16">
        <div className="container-vr">
          <p className="sec-label rv">Insights</p>
          <h1 className="rv max-w-[600px] mb-4">Plain-English Thoughts on Money</h1>
          <p className="rv text-text-mid max-w-[480px]">
            No jargon, no clickbait. Just honest perspectives on insurance, investing, and financial planning from 12 years of working with families.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="bg-bg-alt">
        <div className="container-vr section-vr">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {articles.map((article, i) => (
              <div key={article.title} className="card rv group cursor-pointer" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-accent">{article.category}</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="text-[11px] text-text-light">{article.read}</span>
                </div>
                <h3 className="mb-3 group-hover:text-accent transition-colors duration-200">{article.title}</h3>
                <p className="text-text-mid text-[15px] leading-relaxed">{article.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark">
        <div className="container-vr section-vr text-center">
          <div className="rv">
            <h2 className="mb-4">Have a question about your finances?</h2>
            <p className="text-cream/50 max-w-[400px] mx-auto mb-8">
              WhatsApp me. I respond within 2 hours during business hours.
            </p>
            <a
              href="https://wa.me/919876512340?text=Hi%20Vikram%2C%20I%20have%20a%20question%20about%20financial%20planning"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Ask a Question
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
