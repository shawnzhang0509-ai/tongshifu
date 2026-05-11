import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: 'The Dark Knight Batmobile',
    subtitle: 'Limited Dark Edition',
    price: '$2,999',
    sku: 'TS-DC-BM-001-DK',
    image: '/batmobile.jpg',
    description: 'A masterpiece of engineering and artistry. This special Dark Edition features our proprietary night-black finish with gold accents peeking through the seams — a symbol of the hero who emerges from darkness.',
    specs: ['Pure Brass Construction', 'Hand-Painted Details', 'Limited to 500 Pieces', 'Length: 45cm / 17.7"'],
  },
  {
    id: 2,
    name: 'Bumblebee',
    subtitle: 'Transformers Collection',
    price: '$599',
    sku: 'TS-TF-BB-002',
    image: '/bumblebee.jpg',
    description: 'The beloved Autobot scout, immortalized in solid brass. Every panel line, every mechanical joint faithfully recreated through the ancient lost-wax casting process.',
    specs: ['Pure Brass Construction', 'Copper Patina Finish', 'Height: 28cm / 11"', 'Weight: 2.8kg'],
  },
];

interface DarkEditionSectionProps {
  onAddToCart: (product: { id: number; name: string; price: string; image: string }) => void;
}

export default function DarkEditionSection({ onAddToCart }: DarkEditionSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const items = section.querySelectorAll('.product-reveal');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="shop"
      className="relative py-24 md:py-32"
      style={{ backgroundColor: '#0a0b10' }}
    >
      <div className="px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#E8873A] mb-4">
            The Collection
          </p>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-[#F4F4F5] tracking-tight mb-4">
            Dark Edition
          </h2>
          <p className="font-body text-sm text-[#8A8F9E] tracking-wider uppercase">
            Forged in Shadow, Gilded in Gold
          </p>
        </div>

        {/* Products */}
        <div className="space-y-32">
          {products.map((product, index) => (
            <div
              key={product.id}
              className={`product-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image */}
              <div
                className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div
                  className="relative overflow-hidden group"
                  style={{ aspectRatio: '16/10' }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Spotlight overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(ellipse at 50% 30%, transparent 30%, rgba(10,11,16,0.6) 100%)',
                    }}
                  />
                  {/* Limited badge */}
                  <div
                    className="absolute top-4 left-4 px-3 py-1.5 font-body text-[10px] tracking-[0.2em] uppercase font-semibold"
                    style={{
                      backgroundColor: 'rgba(232, 135, 58, 0.9)',
                      color: '#12141C',
                    }}
                  >
                    Limited Edition
                  </div>
                </div>
              </div>

              {/* Info */}
              <div
                className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div className="space-y-6">
                  <div>
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-[#E8873A] mb-2">
                      {product.subtitle}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F4F4F5] leading-tight">
                      {product.name}
                    </h3>
                  </div>

                  <p className="font-body text-sm text-[#8A8F9E] leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specs */}
                  <ul className="space-y-2">
                    {product.specs.map((spec, i) => (
                      <li
                        key={i}
                        className="font-body text-xs text-[#8A8F9E] tracking-wider flex items-center gap-3"
                      >
                        <span
                          className="w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: '#E8873A' }}
                        />
                        {spec}
                      </li>
                    ))}
                  </ul>

                  {/* Price & CTA */}
                  <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div>
                      <p className="font-body text-xs text-[#8A8F9E] tracking-wider mb-1">
                        {product.sku}
                      </p>
                      <p className="font-display text-2xl font-bold text-[#E8873A]">
                        {product.price}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        onAddToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
                        })
                      }
                      className="font-body text-xs tracking-[0.2em] uppercase px-8 py-3.5 bg-[#E8873A] text-[#12141C] font-semibold hover:bg-[#F4F4F5] transition-colors duration-300"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Product Grid */}
        <div className="mt-32">
          <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F4F4F5] mb-12 text-center">
            Explore More Heroes
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                name: 'Spider-Man',
                price: '$349',
                image: '/spiderman.jpg',
                tag: 'Marvel',
              },
              {
                name: 'Superman',
                price: '$399',
                image: '/superman.jpg',
                tag: 'DC',
              },
              {
                name: 'Iron Man MK85',
                price: '$299',
                image: '/ironman-mk85.jpg',
                tag: 'Marvel',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="product-reveal group relative overflow-hidden cursor-pointer"
              >
                <div style={{ aspectRatio: '3/4' }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                {/* Overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-6 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)',
                  }}
                >
                  <p className="font-body text-[10px] tracking-[0.2em] uppercase text-[#E8873A] mb-1">
                    {item.tag}
                  </p>
                  <h4 className="font-display text-lg font-bold text-[#F4F4F5] mb-1">
                    {item.name}
                  </h4>
                  <p className="font-display text-lg text-[#E8873A]">{item.price}</p>
                  <button
                    onClick={() =>
                      onAddToCart({
                        id: 10 + i,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                      })
                    }
                    className="mt-4 font-body text-[10px] tracking-[0.2em] uppercase py-2.5 border border-white/30 text-[#F4F4F5] hover:border-[#E8873A] hover:text-[#E8873A] transition-colors duration-300 opacity-0 group-hover:opacity-100"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
