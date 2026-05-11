import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NUM_ROWS = 5;
const TEXT = 'LEGENDS IN BRASS';

export default function VenetianReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const slices = gsap.utils.toArray<HTMLElement>('.slices-box .slice');
    const slicesClone = gsap.utils.toArray<HTMLElement>('.slices-box-clone .slice');

    // Main trigger to show the container
    const mainTrigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: '+50vh top',
      scrub: true,
      onEnter: () => gsap.set(container, { opacity: 1 }),
      onLeaveBack: () => gsap.set(container, { opacity: 0 }),
    });

    // Animate each slice pair
    const timelines: gsap.core.Timeline[] = [];
    slices.forEach((slice, index) => {
      const offset = index % 2 === 0 ? -120 : 120;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: '+50vh top',
          scrub: true,
        },
      });

      tl.to(slicesClone[index], {
        yPercent: offset,
        ease: 'power2',
      }, 0);

      tl.to(slice, {
        rotationX: index % 2 === 0 ? 80 : -80,
        ease: 'power2',
      }, '>');

      timelines.push(tl);
    });

    // Fade out after scroll
    const fadeOutTl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: '+50vh top',
        end: '+60vh top',
        scrub: true,
      },
    });

    fadeOutTl.to(container, {
      opacity: 0,
      duration: 0.6,
      onComplete: () => {
        gsap.set(container, { position: 'relative', zIndex: -1 });
      },
    });

    return () => {
      mainTrigger.kill();
      timelines.forEach(tl => tl.kill());
      fadeOutTl.kill();
      ScrollTrigger.getAll().forEach(st => {
        if (st.vars.trigger === document.body) st.kill();
      });
    };
  }, []);

  return (
    <div ref={containerRef} className="venetian-container">
      <div className="text-wrapper">
        {/* Target text (behind everything) */}
        <p className="target" aria-hidden="true">{TEXT}</p>

        {/* Slices box (top layer, reveals copper bg when slices flip) */}
        <div
          className="slices-box"
          style={{ gridTemplateRows: `repeat(${NUM_ROWS}, 1fr)` }}
        >
          {Array.from({ length: NUM_ROWS }).map((_, i) => (
            <div
              key={`slice-${i}`}
              className="slice"
              style={{
                gridRow: `${i + 1}`,
                clipPath: `inset(${(i / NUM_ROWS) * 100}% 0% ${((NUM_ROWS - 1 - i) / NUM_ROWS) * 100}% 0%)`,
              }}
            >
              {TEXT}
            </div>
          ))}
        </div>

        {/* Clone box (bottom layer) */}
        <div
          className="slices-box-clone"
          style={{ gridTemplateRows: `repeat(${NUM_ROWS}, 1fr)` }}
        >
          {Array.from({ length: NUM_ROWS }).map((_, i) => (
            <div
              key={`clone-${i}`}
              className="slice"
              style={{
                gridRow: `${i + 1}`,
                clipPath: `inset(${(i / NUM_ROWS) * 100}% 0% ${((NUM_ROWS - 1 - i) / NUM_ROWS) * 100}% 0%)`,
              }}
            >
              {TEXT}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
