// Empty until the customers endpoint exists (see useMerchants).
// customer: { id, name, email, phone, hub, tier, ltv, orders, favoriteAtelier, lastItem, lastAt, createdAt,
//   appointmentAt?, sizing?: { chest, sleeve, waist }, wishlist: [{ id, name, note, price, image }], notes }
const CUSTOMERS = []

export const useCustomers = () => CUSTOMERS
