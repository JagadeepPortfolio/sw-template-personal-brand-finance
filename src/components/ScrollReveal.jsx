'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    let ctx;
    const init = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      // Small delay to let DOM render after route change
      await new Promise((r) => setTimeout(r, 50));

      ctx = gsap.context(() => {
        const els = document.querySelectorAll('.rv');
        els.forEach((el) => {
          const delay = parseFloat(el.style.transitionDelay || '0') / 1000;
          gsap.fromTo(
            el,
            { opacity: 0, y: 30, filter: 'blur(4px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.6,
              delay,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });
      });
    };

    init();
    return () => ctx?.revert();
  }, [pathname]);

  return null;
}
