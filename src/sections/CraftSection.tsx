import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const craftImages = [
  {
    src: '/craft-workshop.jpg',
    alt: 'Ancient lost-wax casting furnace with molten copper',
    caption: 'The Furnace',
  },
  {
    src: '/craft-detail.jpg',
    alt: 'Master craftsman carving wax sculpture details',
    caption: 'Wax Carving',
  },
  {
    src: '/bumblebee.jpg',
    alt: 'Finished brass sculpture with patina finish',
    caption: 'The Final Piece',
  },
];

export default function CraftSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const images = imagesRef.current;
    if (!section || !title || !images) return;

    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        title.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Image reveal
      const imageEls = images.querySelectorAll('.craft-image-item');
      gsap.fromTo(
        imageEls,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: images,
            start: 'top 75%',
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
      id="craft"
      className="relative py-24 md:py-32"
      style={{ backgroundColor: '#12141C' }}
    >
      <div className="px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Text Content */}
          <div ref={titleRef} className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#E8873A] mb-4">
              Our Craft
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#F4F4F5] mb-6 leading-tight tracking-tight">
              The Lost Wax Method
              <br />
              <span className="text-[#8A8F9E] font-light text-2xl md:text-3xl lg:text-4xl">
                Ancient Craft, Modern Soul
              </span>
            </h2>
            <p className="font-body text-sm text-[#8A8F9E] leading-relaxed mb-6">
              For over three millennia, the lost-wax casting technique has been the gold standard
              for creating intricate metal sculptures. At TONGSHIFU, we preserve this ancient
              craft while pushing its boundaries to capture every detail of modern pop culture icons.
            </p>
            <p className="font-body text-sm text-[#8A8F9E] leading-relaxed mb-8">
              Each piece begins as a hand-carved wax model, encased in layers of refractory
              material. Molten brass at 1,000&deg;C is poured into the mold, replacing the wax
              with permanent metal. After cooling, our artisans spend weeks polishing, coloring,
              and hand-painting each sculpture to perfection.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#E8873A]">3000+</p>
                <p className="font-body text-xs text-[#8A8F9E] mt-1">Years of History</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#E8873A]">72+</p>
                <p className="font-body text-xs text-[#8A8F9E] mt-1">Process Steps</p>
              </div>
              <div>
                <p className="font-display text-2xl md:text-3xl font-bold text-[#E8873A]">100%</p>
                <p className="font-body text-xs text-[#8A8F9E] mt-1">Handmade</p>
              </div>
            </div>
          </div>

          {/* Right: Image Gallery */}
          <div ref={imagesRef} className="lg:col-span-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {craftImages.map((img, index) => (
                <div
                  key={index}
                  className={`craft-image-item relative overflow-hidden group ${
                    index === 0 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div
                    className="relative overflow-hidden"
                    style={{ aspectRatio: index === 0 ? '16/9' : '4/3' }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100 flex items-end"
                      style={{
                        background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                      }}
                    >
                      <p className="font-body text-xs tracking-[0.2em] uppercase text-[#F4F4F5] p-6">
                        {img.caption}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
