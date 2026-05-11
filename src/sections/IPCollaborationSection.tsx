import StarRig from '../components/StarRig';

interface IPCollaborationSectionProps {
  onAddToCart: (product: { id: number; name: string; price: string; image: string }) => void;
}

export default function IPCollaborationSection({ onAddToCart }: IPCollaborationSectionProps) {
  return (
    <section
      id="collaborations"
      className="relative"
      style={{ backgroundColor: '#12141C' }}
    >
      {/* Section Header */}
      <div className="px-6 md:px-12 lg:px-24 pt-24 md:pt-32 pb-12 max-w-[1920px] mx-auto text-center">
        <p className="font-body text-xs tracking-[0.3em] uppercase text-[#E8873A] mb-4">
          Interactive Experience
        </p>
        <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-[#F4F4F5] tracking-tight mb-6">
          Explore the Universe
        </h2>
        <p className="font-body text-sm text-[#8A8F9E] max-w-2xl mx-auto leading-relaxed">
          Hover over the cards to discover each legendary character.
          From Westeros to Cybertron, from Gotham to the Avengers Tower —
          all forged in solid brass.
        </p>
      </div>

      {/* Star Rig 3D Experience */}
      <div className="relative" style={{ height: '100vh' }}>
        <StarRig onAddToCart={onAddToCart} />
      </div>

      {/* Brand Logos Bar */}
      <div
        className="py-16"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-40">
            {['MARVEL', 'DC', 'TRANSFORMERS', 'GAME OF THRONES', 'KUNG FU PANDA', 'GOLD SAINT'].map((ip) => (
              <span key={ip} className="font-display text-sm md:text-base font-bold text-[#F4F4F5] tracking-[0.12em]">
                {ip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
