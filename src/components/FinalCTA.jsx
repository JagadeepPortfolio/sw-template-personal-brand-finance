'use client';
import { useRef, useEffect } from 'react';
import Link from 'next/link';

export default function FinalCTA() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const img = imgRef.current;
    if (!section || !img) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.fromTo(
          img,
          { scale: 1 },
          {
            scale: 1.25,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      });
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden section-dark">
      {/* Background image with scroll zoom */}
      <div className="absolute inset-[-15%]">
        <img
          ref={imgRef}
          src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dark/80" />

      {/* Content */}
      <div className="relative z-10 container-vr section-vr text-center">
        <div className="rv">
          <p className="sec-label justify-center">Ready?</p>
          <h2 className="mb-4 max-w-[600px] mx-auto text-cream">
            Your first consultation is free. No obligations. No product pitches.
          </h2>
          <p className="text-cream/50 max-w-[440px] mx-auto mb-10">
            30 minutes. We&apos;ll discuss your situation, your goals, and whether I can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/919876512340?text=Hi%20Vikram%2C%20I%E2%80%99m%20interested%20in%20a%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Book a Free Consultation
            </a>
            <Link href="/contact" className="btn-ghost !border-cream/20 !text-cream hover:!bg-cream/10">
              Contact Me &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
