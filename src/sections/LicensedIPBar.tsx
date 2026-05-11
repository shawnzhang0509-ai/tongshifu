import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const licensedIPs = [
  'MARVEL',
  'DC',
  'TRANSFORMERS',
  'GAME OF THRONES',
  'KUNG FU PANDA',
  'GOLD SAINT',
  'JURASSIC WORLD',
  'TOM & JERRY',
];

export default function LicensedIPBar() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.ip-item'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-12 md:py-16"
      style={{
        backgroundColor: '#12141C',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
        <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[#8A8F9E] text-center mb-8">
          Officially Licensed By
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 md:gap-x-14 gap-y-4">
          {licensedIPs.map((ip) => (
            <span
              key={ip}
              className="ip-item font-display text-sm md:text-base font-semibold text-[#8A8F9E] tracking-[0.1em] hover:text-[#E8873A] transition-colors duration-300 cursor-default"
            >
              {ip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
