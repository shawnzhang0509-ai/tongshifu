import { useEffect, useState } from 'react';
import { useSpring, animated } from 'react-spring';

interface OrbitProps {
  words: string[];
  radius: number;
  duration: number;
  tiltDeg: number;
  reverse?: boolean;
}

function Orbit({ words, radius, duration, tiltDeg, reverse = false }: OrbitProps) {
  const charSet = words.join(' ').split('');
  const N = 100;
  const paddedChars: string[] = [];
  for (let i = 0; i < N; i++) {
    paddedChars.push(i < charSet.length ? charSet[i] : '\u00A0');
  }

  return (
    <div
      className="orbit-container"
      style={{
        transform: `rotateX(${tiltDeg}deg) rotateY(${tiltDeg}deg)`,
        animation: `${duration}s linear infinite ${reverse ? 'reverse' : 'normal'} spin`,
      }}
    >
      {paddedChars.map((char, i) => (
        <span
          key={`${char}-${i}`}
          className="orbit-char"
          style={{
            transform: `rotate(${(360 / N) * i}deg) translateY(-${radius}px)`,
            transformOrigin: 'center center',
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}

interface FlipCardProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  price: string;
  onAddToCart: () => void;
}

function FlipCard({ imageSrc, title, subtitle, price, onAddToCart }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);

  const spring = useSpring({
    transform: `
      rotateY(${flipped ? 180 : 0}deg)
      translateZ(50px)
      scale(${flipped ? 1.05 : 1})
    `,
    boxShadow: flipped
      ? '0 25px 50px -12px rgba(0, 0, 0, 0.7)'
      : '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
    config: { mass: 1, tension: 170, friction: 26 },
  });

  return (
    <animated.div
      className="flip-card-container"
      style={{
        ...spring,
        transformStyle: 'preserve-3d',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {/* Front face */}
      <div
        className="flip-card-face flip-card-front"
        style={{ backgroundImage: `url(${imageSrc})` }}
      >
        <div
          className="absolute bottom-0 left-0 right-0 p-4"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          }}
        >
          <p className="font-body text-[9px] tracking-[0.2em] uppercase text-[#E8873A] mb-1">
            {subtitle}
          </p>
          <p className="font-display text-sm font-bold text-[#F4F4F5] tracking-wide">
            {title}
          </p>
        </div>
      </div>

      {/* Back face */}
      <div className="flip-card-face flip-card-back">
        <h3 className="font-display text-lg font-bold text-[#F4F4F5] mb-1">
          {title}
        </h3>
        <p className="font-body text-[10px] text-[#8A8F9E] tracking-[0.15em] uppercase mb-3">
          {subtitle}
        </p>
        <p className="font-display text-xl font-light text-[#E8873A] mb-4">
          {price}
        </p>
        <p className="font-body text-[11px] text-[#8A8F9E] mb-6 leading-relaxed">
          Handcrafted from pure brass using 3,000-year-old lost-wax casting. Limited edition collectible.
        </p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart();
          }}
          className="font-body text-[10px] tracking-[0.2em] uppercase px-6 py-2.5 border border-[#E8873A] text-[#E8873A] hover:bg-[#E8873A] hover:text-[#12141C] transition-all duration-300"
        >
          Add to Cart
        </button>
      </div>
    </animated.div>
  );
}

interface StarRigProps {
  onAddToCart: (product: { id: number; name: string; price: string; image: string }) => void;
}

export default function StarRig({ onAddToCart }: StarRigProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const spring = useSpring({
    transform: `rotateY(${tilt.x}deg) rotateX(${-tilt.y}deg)`,
    config: { mass: 1, tension: 170, friction: 26 },
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      setTilt({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const cards = [
    { image: '/ironman-mk85.jpg', title: 'Iron Man MK85', subtitle: 'MARVEL', price: '$299', id: 801 },
    { image: '/iron-throne.jpg', title: 'The Iron Throne', subtitle: 'GAME OF THRONES', price: '$1,299', id: 802 },
    { image: '/optimus-prime.jpg', title: 'Optimus Prime', subtitle: 'TRANSFORMERS', price: '$599', id: 803 },
    { image: '/kungfu-panda.jpg', title: 'Po', subtitle: 'KUNG FU PANDA', price: '$249', id: 804 },
    { image: '/gold-saint.jpg', title: 'Gold Saint', subtitle: 'GOLD SAINT', price: '$499', id: 805 },
  ];

  return (
    <div className="star-rig-container">
      <animated.div
        className="tilt-wrapper"
        style={{ transform: spring.transform }}
      >
        <div className="orbits">
          <Orbit words={['MARVEL']} radius={280} duration={30} tiltDeg={55} />
          <Orbit words={['DC']} radius={220} duration={20} tiltDeg={-40} reverse />
          <Orbit words={['TRANSFORMERS']} radius={350} duration={40} tiltDeg={30} />
          <Orbit words={['GAME OF THRONES']} radius={320} duration={35} tiltDeg={-50} reverse />
          <Orbit words={['BRASS MASTER']} radius={180} duration={25} tiltDeg={-60} reverse />
        </div>

        <div className="card-stage" style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', padding: '0 24px' }}>
          {cards.map((card) => (
            <FlipCard
              key={card.id}
              imageSrc={card.image}
              title={card.title}
              subtitle={card.subtitle}
              price={card.price}
              onAddToCart={() => onAddToCart({
                id: card.id,
                name: card.title,
                price: card.price,
                image: card.image,
              })}
            />
          ))}
        </div>
      </animated.div>
    </div>
  );
}
