import type { UiLayoutSlot } from '@lib/color/layoutModes';

/** Container query context so the storefront scales against its own width. */
export const STORE_CONTAINER_CLASS = 'preview-root @container/store';
export const STORE_GUTTER_CLASS = 'px-5 @min-[720px]/store:px-8';

export const STORE_NAV = ['Cerámica', 'Textil', 'Papelería'] as const;
export const STORE_FILTERS = ['Todo', 'Nuevo', 'Edición limitada'] as const;
export const STORE_FOOTER_LINKS = ['Envíos', 'Devoluciones', 'Taller', 'Contacto'] as const;

export type StoreCategory = { name: string; count: number; slot: 'brand1' | 'brand2' | 'brand3' };

/** Category tiles under the hero; each takes one brand color so the palette reads as merchandising. */
export const STORE_CATEGORIES: StoreCategory[] = [
  { name: 'Cerámica', count: 32, slot: 'brand1' },
  { name: 'Textil', count: 18, slot: 'brand2' },
  { name: 'Papelería', count: 12, slot: 'brand3' },
];

export type StoreValue = { icon: 'sparkles' | 'truck' | 'rotate'; title: string; detail: string };

export const STORE_VALUES: StoreValue[] = [
  { icon: 'sparkles', title: 'Hecho a mano', detail: 'Cada pieza sale de nuestro taller.' },
  { icon: 'truck', title: 'Envío en 48 h', detail: 'Gratis a partir de 60,00 €.' },
  { icon: 'rotate', title: '30 días para devolver', detail: 'Sin preguntas ni letra pequeña.' },
];

/** Price of the bottle vase tagged on the hero still life. */
export const STORE_HERO_PICK_PRICE = 38;

export type StoreProduct = {
  name: string;
  detail: string;
  price: number;
  slot: UiLayoutSlot;
  badge?: 'Nuevo' | 'Últimas unidades';
};

export const STORE_PRODUCTS: StoreProduct[] = [
  { name: 'Taza de barro', detail: 'Esmalte mate · 300 ml', price: 24, slot: 'brand1', badge: 'Nuevo' },
  { name: 'Mantel de lino', detail: 'Lavado · 140 × 200 cm', price: 68, slot: 'brand2' },
  { name: 'Cuaderno cosido', detail: 'Papel sin ácido · A5', price: 16, slot: 'brand3', badge: 'Últimas unidades' },
  { name: 'Jarra de gres', detail: 'Hecha a mano · 1 l', price: 42, slot: 'brand4' },
];

export const STORE_FREE_SHIPPING_THRESHOLD = 60;

/** Format a price in euros using the Spanish convention. */
export function formatStorePrice(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} €`;
}

/** "1 pieza" / "N piezas" for counts in the catalog. */
export function formatPieceCount(count: number): string {
  return count === 1 ? '1 pieza' : `${count} piezas`;
}

/** Share of the free-shipping threshold already in the cart, clamped to 0–1. */
export function getShippingProgress(cartTotal: number): number {
  return Math.min(1, Math.max(0, cartTotal / STORE_FREE_SHIPPING_THRESHOLD));
}

/** Banner copy that reflects how close the cart is to free shipping. */
export function getShippingNote(cartTotal: number): string {
  const missing = STORE_FREE_SHIPPING_THRESHOLD - cartTotal;
  if (missing <= 0) return 'Envío gratis en este pedido';
  return `Te faltan ${formatStorePrice(missing)} para el envío gratis`;
}
