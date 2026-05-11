import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  id: number;
  name: string;
  series: string;
  price: string;
  image: string;
  tag?: string;
}

const series = [
  {
    title: 'MARVEL',
    subtitle: 'Avengers Collection',
    description: 'Iron Man, Spider-Man, and more — cast in solid brass with hand-painted armor details.',
    products: [
      { id: 101, name: 'Iron Man MK85', series: 'MARVEL', price: '$299', image: '/ironman-mk85.jpg', tag: 'Best Seller' },
      { id: 102, name: 'Spider-Man', series: 'MARVEL', price: '$349', image: '/spiderman.jpg' },
    ],
  },
  {
    title: 'DC',
    subtitle: 'Superman & Batman',
    description: 'The Man of Steel and the Dark Knight, rendered in timeless brass.',
    products: [
      { id: 201, name: 'Superman', series: 'DC', price: '$399', image: '/superman.jpg' },
      { id: 202, name: 'The Batmobile', series: 'DC', price: '$2,999', image: '/batmobile.jpg', tag: 'Limited Edition' },
    ],
  },
  {
    title: 'TRANSFORMERS',
    subtitle: 'Autobots Collection',
    description: 'More than meets the eye. Robots in disguise, forged in brass.',
    products: [
      { id: 301, name: 'Optimus Prime', series: 'Transformers', price: '$599', image: '/optimus-prime.jpg', tag: 'New Arrival' },
      { id: 302, name: 'Bumblebee', series: 'Transformers', price: '$599', image: '/bumblebee.jpg' },
    ],
  },
  {
    title: 'GAME OF THRONES',
    subtitle: 'The Iron Throne',
    description: 'The throne of swords, forged in brass for the true ruler of your collection.',
    products: [
      { id: 401, name: 'The Iron Throne', series: 'Game of Thrones', price: '$1,299', image: '/iron-throne.jpg', tag: 'Limited Edition' },
    ],
  },
  {
    title: 'KUNG FU PANDA',
    subtitle: 'DreamWorks Collection',
    description: 'Po and the Furious Five, bringing martial arts mastery to your display.',
    products: [
      { id: 501, name: 'Po', series: 'Kung Fu Panda', price: '$249', image: '/kungfu-panda.jpg' },
    ],
  },
  {
    title: 'GOLD SAINT',
    subtitle: 'Legendary Knights',
    description: 'Armored in gold, these constellation knights are the pinnacle of brass artistry.',
    products: [
      { id: 601, name: 'Gold Saint Knight', series: 'Gold Saint', price: '$499', image: '/gold-saint.jpg', tag: 'Exclusive' },
    ],
  },
];

interface ProductSeriesProps {
  onAddToCart: (product: { id: number; name: string; price: string; image: string }) => void;
}

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: ProductSeriesProps['onAddToCart'] }) {
  return (
    <div className="group relative overflow-hidden cursor-pointer bg-[#1A1D2C]">
      <div style={{ aspectRatio: '3/4' }} className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Tag */}
        {product.tag && (
          <div
            className="absolute top-3 left-3 px-2.5 py-1 font-body text-[9px] tracking-[0.15em] uppercase font-semibold"
            style={{
              backgroundColor: product.tag === 'Limited Edition' ? '#E8873A' : product.tag === 'New Arrival' ? '#34D399' : '#1A1D2C',
              color: product.tag === 'Limited Edition' || product.tag === 'New Arrival' ? '#12141C' : '#E8873A',
              border: product.tag === 'Exclusive' || product.tag === 'Best Seller' ? '1px solid #E8873A' : 'none',
            }}
          >
            {product.tag}
          </div>
        )}
        {/* Hover overlay with CTA */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: 'rgba(18, 20, 28, 0.7)' }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
              });
            }}
            className="font-body text-[10px] tracking-[0.2em] uppercase px-8 py-3 bg-[#E8873A] text-[#12141C] font-semibold hover:bg-[#F4F4F5] transition-colors duration-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
          >
            Add to Cart
          </button>
          <span className="font-body text-[10px] tracking-[0.15em] uppercase text-[#8A8F9E] hover:text-[#F4F4F5] transition-colors">
            View Details
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="p-4">
        <p className="font-body text-[10px] tracking-[0.2em] uppercase text-[#8A8F9E] mb-1">
          {product.series}
        </p>
        <h4 className="font-display text-sm font-semibold text-[#F4F4F5] mb-1 group-hover:text-[#E8873A] transition-colors">
          {product.name}
        </h4>
        <p className="font-display text-sm font-bold text-[#E8873A]">{product.price}</p>
      </div>
    </div>
  );
}

export default function ProductSeries({ onAddToCart }: ProductSeriesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const blocks = section.querySelectorAll('.series-block');
      blocks.forEach((block) => {
        gsap.fromTo(
          block.querySelectorAll('.series-reveal'),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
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
      style={{ backgroundColor: '#12141C' }}
    >
      <div className="px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <p className="series-reveal font-body text-xs tracking-[0.3em] uppercase text-[#E8873A] mb-4">
            The Collection
          </p>
          <h2 className="series-reveal font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4F4F5] tracking-tight mb-5">
            Licensed Brass Sculptures
          </h2>
          <p className="series-reveal font-body text-sm text-[#8A8F9E] max-w-2xl mx-auto leading-relaxed">
            Official collectibles from the world's most beloved franchises,
            each cast in solid brass by master artisans.
          </p>
        </div>

        {/* Series Blocks */}
        <div className="space-y-24">
          {series.map((s, index) => (
            <div
              key={s.title}
              className={`series-block ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Series Header */}
              <div className="series-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
                <div>
                  <p className="font-body text-[10px] tracking-[0.3em] uppercase text-[#E8873A] mb-2">
                    {s.subtitle}
                  </p>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F4F4F5] tracking-tight">
                    {s.title}
                  </h3>
                </div>
                <p className="font-body text-sm text-[#8A8F9E] max-w-md leading-relaxed">
                  {s.description}
                </p>
              </div>

              {/* Products Grid */}
              <div
                className={`grid gap-4 ${
                  s.products.length === 1
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-2'
                }`}
              >
                {s.products.map((product) => (
                  <div key={product.id} className={s.products.length === 1 ? 'md:max-w-md' : ''}>
                    <ProductCard product={product} onAddToCart={onAddToCart} />
                  </div>
                ))}
              </div>

              {/* Divider */}
              {index < series.length - 1 && (
                <div className="series-reveal mt-24 border-b border-white/6" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
