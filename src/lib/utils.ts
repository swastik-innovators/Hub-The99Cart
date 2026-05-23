import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function calculateTax(price: number, taxRate: number = 0.05) {
  return price * taxRate;
}

export function generateSecureDownloadLink(productId: string) {
  // Mock logic for generating a secure, time-limited token
  const token = Math.random().toString(36).substring(7);
  const expiration = Date.now() + 3600000; // 1 hour from now
  return `/api/download?pid=${productId}&token=${token}&expires=${expiration}`;
}

export function validateCoupon(code: string, subtotal: number) {
  // Mock coupon logic
  const validCoupons: Record<string, number> = {
    "WELCOME10": 0.10,
    "SAVE20": 0.20,
    "FLASH50": 0.50,
  };

  const discount = validCoupons[code.toUpperCase()];
  if (discount) {
    return { valid: true, discount, amount: subtotal * discount };
  }
  return { valid: false, discount: 0, amount: 0 };
}
