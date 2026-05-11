import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer
      id="footer"
      className="relative"
      style={{
        backgroundColor: '#12141C',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Newsletter Section */}
      <div className="px-6 md:px-12 lg:px-24 py-24 max-w-[1920px] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <h3
            className="font-display text-3xl md:text-4xl font-bold text-[#F4F4F5] mb-4 tracking-tight"
          >
            Join the Inner Circle
          </h3>
          <p className="font-body text-sm text-[#8A8F9E] mb-10 leading-relaxed">
            Be the first to know about limited edition releases, exclusive offers, and the stories behind each masterpiece.
          </p>

          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center border-b-2 border-[#E8873A]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 bg-transparent py-4 font-body text-[#F4F4F5] text-sm placeholder:text-[#8A8F9E] focus:outline-none"
                required
              />
              <button
                type="submit"
                className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#E8873A] hover:text-[#F4F4F5] transition-colors px-4 py-4"
              >
                {subscribed ? 'Subscribed!' : 'Subscribe'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        className="px-6 md:px-12 lg:px-24 py-8 max-w-[1920px] mx-auto"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="font-body text-xs text-[#8A8F9E] tracking-wider">
            &copy; 2025 TONGSHIFU. ALL RIGHTS RESERVED.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-6">
            {/* X (Twitter) */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A8F9E] hover:text-[#E8873A] transition-colors duration-300"
              aria-label="X (Twitter)"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A8F9E] hover:text-[#E8873A] transition-colors duration-300"
              aria-label="Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#8A8F9E] hover:text-[#E8873A] transition-colors duration-300"
              aria-label="Facebook"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
