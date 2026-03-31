import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="section-dark pb-[100px]">
      <div className="container-vr section-vr">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <p className="text-cream font-bold text-[20px] tracking-[-1px] mb-3">
              Vikram Rao<span className="text-accent-light">.</span>
            </p>
            <p className="text-cream/50 text-[14px] leading-relaxed max-w-[280px]">
              SEBI Registered Investment Adviser. Fee-only financial planning for families in Hyderabad.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-cream/30 text-[11px] font-medium tracking-[0.15em] uppercase mb-4">Pages</p>
            <div className="flex flex-col gap-2">
              {[
                { href: '/about', label: 'About' },
                { href: '/services', label: 'Services' },
                { href: '/insights', label: 'Insights' },
                { href: '/stories', label: 'Client Stories' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link key={link.href} href={link.href} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-cream/30 text-[11px] font-medium tracking-[0.15em] uppercase mb-4">Contact</p>
            <div className="flex flex-col gap-2">
              <a href="tel:+919876512340" className="footer-link">+91 98765 12340</a>
              <a href="mailto:vikram@vikramrao.in" className="footer-link">vikram@vikramrao.in</a>
              <p className="footer-link">Jubilee Hills, Hyderabad</p>
              <a href="https://linkedin.com/in/vikramrao-cfp" target="_blank" rel="noopener noreferrer" className="footer-link">
                LinkedIn →
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-6 border-t border-cream/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-cream/30 text-[12px]">
            &copy; {new Date().getFullYear()} Vikram Rao. All rights reserved.
          </p>
          <p className="text-cream/20 text-[11px]">
            SEBI RIA: INA000XXXXX &middot; IRDA License: XXXXXXX
          </p>
        </div>
      </div>
    </footer>
  );
}
