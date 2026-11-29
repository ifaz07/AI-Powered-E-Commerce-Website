import { daysSince } from '../utils/format.js'

export const CUSTOMERS_PAGE = {
  eyebrow: 'Atelier Administration • Registry',
  title: 'Patron Directory & Wardrobe Vaults',
  text: 'Client relationships, private showroom bookings, lifetime acquisitions and patronage tiers.',
  export: 'Export registry',
  invite: 'Invite VIP patron',
  search: 'Search by patron name, phone (+880) or email...',
  allTiers: 'All patronage tiers',
  allHubs: 'All hub locations',
  noun: 'patrons',
  empty: { title: 'No patrons yet', text: 'Customers appear here after they register.' },
  noMatch: { title: 'No patrons match', text: 'Try a different search, tier or hub.' },
}

export const TIERS = {
  archival: { label: 'Archival circle', tone: 'ink' },
  atelier: { label: 'Atelier patron', tone: 'neutral' },
  verified: { label: 'Verified member', tone: 'plain' },
  showroom: { label: 'Showroom guest', tone: 'plain' },
}

export const CUSTOMER_TABS = [
  { id: 'all', label: 'All patrons', test: () => true },
  { id: 'vip', label: 'Archival circle VIPs', test: (c) => c.tier === 'archival' },
  { id: 'buyers', label: 'Active buyers', test: (c) => c.orders > 0 },
  { id: 'showroom', label: 'Showroom guests', test: (c) => c.tier === 'showroom' },
  { id: 'new', label: 'New registrations', test: (c) => daysSince(c.createdAt) < 30 },
]

export const CUSTOMER_COLUMNS = ['Patron profile', 'Hub & tier', 'Lifetime value & orders', 'Favourite atelier', 'Last acquisition']

export const CUSTOMER_KPIS = {
  total: 'Total patrons',
  ltv: 'Average patron LTV',
  repeat: 'Repeat purchase rate',
  bookings: 'Private appointments',
}

export const VAULT = {
  eyebrow: 'Private vault preview',
  lifetime: 'Lifetime acquisitions',
  preferred: 'Preferred atelier',
  sizing: 'Master sizing specs',
  sizingFields: [
    { id: 'chest', label: 'Chest' },
    { id: 'sleeve', label: 'Sleeve' },
    { id: 'waist', label: 'Waist' },
  ],
  noSizing: 'No measurements saved yet.',
  wishlist: 'Garment wishlist & holds',
  noWishlist: 'Nothing on this patron’s wishlist yet.',
  notes: 'Private atelier notes',
  noNotes: 'No notes yet.',
  whatsapp: 'Direct concierge WhatsApp',
  noPhone: 'No phone number on file.',
  book: 'Book showroom',
  complete: 'Complete vault',
  empty: { title: 'No patron selected', text: 'Pick a patron from the list to open their vault.' },
}
