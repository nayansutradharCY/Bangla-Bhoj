import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';
import { getWhatsAppCartUrl } from '../lib/whatsapp';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const whatsappUrl = getWhatsAppCartUrl(cartItems);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-orange-100 flex items-center justify-between bg-orange-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#EA580C] text-white flex items-center justify-center font-bold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E1E1E]">Your Plate</h3>
                  <p className="text-xs text-gray-500">{totalItemsCount} items selected</p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close cart"
                className="p-2 rounded-full hover:bg-orange-100 text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-16">
                  <ShoppingBag className="w-16 h-16 stroke-1 mb-4 text-orange-200" />
                  <h4 className="text-lg font-bold text-gray-700 mb-1">Your plate is empty</h4>
                  <p className="text-sm text-gray-500 max-w-xs">
                    Explore our delicious thalis and Bengali specialties to add items to your plate.
                  </p>
                </div>
              ) : (
                <>
                  {cartItems.map((ci) => (
                    <div
                      key={ci.item.id}
                      className="flex items-center gap-4 p-4 rounded-2xl bg-orange-50/30 border border-orange-100"
                    >
                      <img
                        src={ci.item.image}
                        alt={ci.item.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-[#1E1E1E] text-sm truncate">{ci.item.name}</h4>
                        <span className="text-xs text-gray-500">{ci.item.category}</span>
                        <div className="flex items-center gap-3 mt-2">
                          <button
                            onClick={() => onUpdateQuantity(ci.item.id, -1)}
                            className="w-7 h-7 rounded-lg bg-white border border-orange-200 flex items-center justify-center text-[#EA580C] hover:bg-orange-100 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-bold text-sm text-[#1E1E1E]">{ci.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(ci.item.id, 1)}
                            className="w-7 h-7 rounded-lg bg-white border border-orange-200 flex items-center justify-center text-[#EA580C] hover:bg-orange-100 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveItem(ci.item.id)}
                        aria-label="Remove item"
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={onClearCart}
                      className="text-xs font-semibold text-red-500 hover:underline flex items-center gap-1"
                    >
                      Clear Plate
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Footer / Checkout */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-orange-100 bg-orange-50/50">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold shadow-lg shadow-green-600/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-3 text-base"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Order via WhatsApp</span>
                </a>
                <p className="text-center text-[11px] text-gray-500 mt-3">
                  Clicking will open WhatsApp with your itemized plate list ready to send.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
