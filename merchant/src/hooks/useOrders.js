// Empty until the orders endpoint exists (see useProducts).
// order: { id, placedAt, customer, area, item, productId?, variant?, image?, quantity, total, method,
//   status: 'pending' | 'packed' | 'transit' | 'delivered', onTime? (delivered only), payoutDue? }
const ORDERS = []

export const useOrders = () => ORDERS
