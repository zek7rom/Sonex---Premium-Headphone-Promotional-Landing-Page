export const PRICE = 249
export const CART_KEY = 'audix-cart-v1'
export const variants = [
  { id: 'black', name: 'Midnight Black', color: '#171717', image: '/images/product-black.webp' },
  { id: 'silver', name: 'Silver Gray', color: '#C8CDD2', image: '/images/product-silver.webp' },
  { id: 'cream', name: 'Soft Cream', color: '#E5D9C9', image: '/images/product-cream.webp' },
] as const
export type VariantId = (typeof variants)[number]['id']
export type ProductVariant = (typeof variants)[number]
export const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
export const findVariant = (id: VariantId) => variants.find(v => v.id === id)!
export const analyticsItem = (id: VariantId, quantity = 1) => ({
  item_id: 'audix-one-' + id, item_name: 'SONEX One', item_variant: findVariant(id).name, price: PRICE, quantity,
})
