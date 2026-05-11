import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(
      overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: 'power2.out' }
    )
      .fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        '-=0.6'
      )
      .fromTo(
        subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      )
      .fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
        '-=0.4'
      );

    return () => { tl.kill(); };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '600px', backgroundColor: '#000' }}
    >
      {/* Background Image - Product Collection Hero Shot */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/hero-collection.jpg)',
          transform: 'scale(1.05)',
        }}
      />

      {/* Dark gradient overlay for text readability */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(to top, rgba(10,11,16,0.95) 0%, rgba(10,11,16,0.4) 40%, rgba(10,11,16,0.2) 60%, rgba(10,11,16,0.5) 100%)
          `,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-end h-full px-6 pb-20 md:pb-28 text-center">
        {/* Tagline */}
        <p
          className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-[#E8873A] mb-5"
        >
          Officially Licensed &middot; Solid Brass &middot; Handcrafted
        </p>

        {/* Main Title */}
        <h1
          ref={titleRef}
          className="font-display text-4xl md:text-6xl lg:text-7xl font-black text-[#F4F4F5] mb-5 tracking-tight max-w-5xl"
          style={{
            letterSpacing: '-0.02em',
            lineHeight: 1.05,
            textShadow: '0 2px 40px rgba(0,0,0,0.6)',
          }}
        >
          Museum-Grade Brass Sculptures of Your Favorite Legends
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="font-body text-sm md:text-base text-[#8A8F9E] max-w-2xl mb-10 leading-relaxed"
        >
          From Marvel superheroes to Transformers, Game of Thrones to Kung Fu Panda —
          each piece is cast in solid brass using a 3,000-year-old lost-wax technique.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#shop"
            className="font-body text-xs tracking-[0.25em] uppercase px-10 py-4 bg-[#E8873A] text-[#12141C] font-semibold hover:bg-[#F4F4F5] transition-colors duration-300"
          >
            Shop Collections
          </a>
          <a
            href="#craft"
            className="font-body text-xs tracking-[0.25em] uppercase px-10 py-4 border border-white/30 text-[#F4F4F5] hover:border-[#E8873A] hover:text-[#E8873A] transition-colors duration-300"
          >
            Our Craft
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="font-body text-[10px] tracking-[0.2em] uppercase text-[#8A8F9E]">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-[#E8873A] to-transparent" />
        </div>
      </div>
    </section>
  );
}
