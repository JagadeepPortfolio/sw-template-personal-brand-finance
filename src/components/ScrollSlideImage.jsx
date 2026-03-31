'use client';
import { useRef, useEffect } from 'react';

export default function ScrollSlideImage({ src, alt, className = '' }) {
  const imgRef = useRef(null);

  useEffect(() => {
    const el = imgRef.current;
    if (!el || window.innerWidth >= 768) return;

    let ctx;
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Slide in from left on enter
        gsap.fromTo(
          el,
          { x: -80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 50%',
              scrub: 0.4,
            },
          }
        );

        // Slide out to right on leave
        gsap.to(el, {
          x: 100,
          opacity: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 20%',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      });
    };

    init();
    return () => ctx?.revert();
  }, []);

  return (
    <div ref={imgRef} className={className}>
      <div className="relative aspect-[4/5] rounded-[16px] overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
    </div>
  );
}
