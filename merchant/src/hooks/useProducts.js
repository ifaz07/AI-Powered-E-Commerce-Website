// Empty until the products endpoint exists.
// product: { id, name, category (an id from CATEGORIES), price, status: 'live' | 'draft' | 'hidden',
//   images: [address] (1 to 5, the first is the cover), sizes: [{ label, measurement?, stock }], fabric?, story? }
const PRODUCTS = []

export const useProducts = () => PRODUCTS
