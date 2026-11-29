// Empty until the orders endpoint exists (see useMerchants).
// order: { id, item, merchant, tag, patron, area, address, total, method, settlement, carrier, carrierRole, escort,
//   status, statusNote, channel: 'white-glove' | 'inspection' | 'loom', region, hub, placedAt, deliveredAt?, onTime?, escrowHeld? }
const ORDERS = []

export const useOrders = () => ORDERS
