import { CartItem } from '../types';
import { RESTAURANT_INFO } from '../data/restaurant';

export function getWhatsAppGeneralUrl(customText?: string): string {
  const text = customText || "Hello Bangla Bhoj, I would like to know more about your menu.";
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppCartUrl(cartItems: CartItem[]): string {
  if (cartItems.length === 0) {
    return getWhatsAppGeneralUrl("Hello Bangla Bhoj, I want to place an order.");
  }

  let message = "Hello Bangla Bhoj,\n\nI would like to place an order.\n\nSelected items:\n";
  
  cartItems.forEach(ci => {
    message += `- ${ci.item.name} × ${ci.quantity}\n`;
  });

  message += "\nPlease let me know the availability and details.";

  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
