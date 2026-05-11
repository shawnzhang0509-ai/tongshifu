import { useEffect } from 'react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: { id: number; name: string; price: string; image: string; qty: number }[];
  onUpdateQty: (id: number, delta: number) => void;
}

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty }: CartDrawerProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const total = cartItems.reduce((sum, item) => {
    const price = parseFloat(item.price.replace('$', ''));
    return sum + price * item.qty;
  }, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="cart-drawer-overlay"
          onClick={onClose}
          style={{ opacity: isOpen ? 1 : 0 }}
        />
      )}

      {/* Panel */}
      <div className={`cart-drawer-panel ${isOpen ? 'open' : ''}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="font-display text-xl font-bold text-[#F4F4F5]">
              Your Cart
            </h2>
            <button
              onClick={onClose}
              className="text-[#8A8F9E] hover:text-[#F4F4F5] transition-colors"
              aria-label="Close cart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8A8F9E"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mb-4"
                >
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
                <p className="font-body text-[#8A8F9E] text-sm">
                  Your cart is empty
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 items-start"
                  >
                    <div
                      className="w-20 h-24 flex-shrink-0 bg-cover bg-center border border-white/10"
                      style={{ backgroundImage: `url(${item.image})` }}
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-sm font-semibold text-[#F4F4F5] truncate">
                        {item.name}
                      </h3>
                      <p className="font-body text-sm text-[#E8873A] mt-1">
                        {item.price}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#8A8F9E] hover:text-[#F4F4F5] hover:border-[#F4F4F5] transition-colors text-sm"
                        >
                          -
                        </button>
                        <span className="font-body text-sm text-[#F4F4F5] w-6 text-center">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center border border-white/20 text-[#8A8F9E] hover:text-[#F4F4F5] hover:border-[#F4F4F5] transition-colors text-sm"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-4">
                <span className="font-body text-sm text-[#8A8F9E]">Subtotal</span>
                <span className="font-display text-lg font-bold text-[#F4F4F5]">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button className="w-full py-4 font-body text-sm font-semibold tracking-[0.2em] uppercase bg-[#E8873A] text-[#12141C] hover:bg-[#F4F4F5] transition-colors duration-300">
                Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
