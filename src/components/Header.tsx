import { useEffect, useState } from 'react';

interface HeaderProps {
  onCartClick: () => void;
  cartCount: number;
}

export default function Header({ onCartClick, cartCount }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? 'rgba(18, 20, 28, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div className="flex items-center justify-between h-16 px-6 md:px-12 lg:px-24 max-w-[1920px] mx-auto">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-body text-lg md:text-xl font-bold tracking-[0.15em] text-[#F4F4F5] hover:text-[#E8873A] transition-colors duration-300"
        >
          TONGSHIFU
        </button>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <button
            onClick={() => scrollTo('shop')}
            className="nav-link font-body text-sm font-medium tracking-wider uppercase"
          >
            Shop
          </button>
          <button
            onClick={() => scrollTo('craft')}
            className="nav-link font-body text-sm font-medium tracking-wider uppercase"
          >
            Our Craft
          </button>
          <button
            onClick={() => scrollTo('collaborations')}
            className="nav-link font-body text-sm font-medium tracking-wider uppercase"
          >
            Collaborations
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-6">
          <button
            onClick={onCartClick}
            className="relative text-[#F4F4F5] hover:text-[#E8873A] transition-colors duration-300"
            aria-label="Cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            <span
              className="absolute -top-1.5 -right-2 text-[10px] font-bold rounded-full flex items-center justify-center"
              style={{
                width: '16px',
                height: '16px',
                backgroundColor: '#E8873A',
                color: '#12141C',
              }}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
