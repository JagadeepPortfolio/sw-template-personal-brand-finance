'use client';
import { useRef, useEffect } from 'react';

export default function FlipCard({
  imageSrc,
  imageAlt = '',
  name = 'VIKRAM RAO',
  subtitle = 'Certified Financial Planner',
  className = '',
  reverse = false,
  noLoadAnim = false,
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Scale-in on load (skip for reverse cards — they animate via scroll)
        if (!noLoadAnim) {
          gsap.fromTo(
            wrap,
            { scale: 0.92, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1, delay: 1.9, ease: 'power3.out' }
          );
        } else {
          gsap.set(wrap, { opacity: 1 });
        }

        if (reverse) {
          // Starts showing back (180) → scrolls to front (0)
          gsap.set(inner, { rotateY: 180 });
          gsap.to(inner, {
            rotateY: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 85%',
              end: 'center center',
              scrub: 0.6,
            },
          });
        } else {
          // Starts showing front (0) → scrolls to back (180)
          gsap.to(inner, {
            rotateY: 180,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'center center',
              end: 'bottom top',
              scrub: 0.6,
            },
          });
        }
      });
    };

    init();
    return () => ctx?.revert();
  }, [reverse, noLoadAnim]);

  return (
    <div
      ref={wrapRef}
      className={`opacity-0 ${className}`}
      style={{ perspective: '1400px' }}
    >
      <div
        ref={innerRef}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front — photo */}
        <div
          className="absolute inset-0 rounded-[24px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.15)]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <img
            src={imageSrc}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        {/* Back — name highlight over faded photo */}
        <div
          className="absolute inset-0 rounded-[24px] overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.15)] flex items-center justify-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <img
            src={imageSrc}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-[0.12]"
          />
          <div className="absolute inset-0 bg-[var(--dark)]/85" />
          <div className="relative z-10 text-center px-6">
            <p
              className="text-cream font-[800] tracking-[-2px] leading-[1]"
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}
            >
              {name}
            </p>
            <div className="w-10 h-[2px] bg-accent mx-auto mt-3 mb-3" />
            <p className="text-cream/50 text-[13px] tracking-[0.15em] uppercase font-medium">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
