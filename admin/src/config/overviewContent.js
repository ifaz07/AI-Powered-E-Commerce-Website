import { MdGroup, MdLocalShipping, MdPayments, MdPendingActions, MdStorefront } from 'react-icons/md'

export const OVERVIEW_HEADER = {
  title: 'Merchant & Operations Overview',
  text: 'Oversight of marketplace revenue, merchant onboarding and active dispatches.',
  invite: 'Invite merchant',
}

export const KPI_CARDS = {
  revenue: { label: 'Total revenue', icon: MdPayments },
  orders: { label: 'Active orders', icon: MdLocalShipping },
  merchants: { label: 'Total merchants', icon: MdStorefront },
  customers: { label: 'Total customers', icon: MdGroup },
  applications: { label: 'Pending applications', icon: MdPendingActions, tone: 'terracotta' },
}

export const DIRECTORY = {
  title: 'Merchant directory',
  text: 'Manage active storefronts, catalogues and regional merchants.',
  allCategories: 'All categories',
  allStatuses: 'All statuses',
  empty: { title: 'No merchants yet', text: 'Approved merchants and their storefronts will be listed here.' },
}

export const RECENT_ORDERS = {
  title: 'Recent orders & transactions',
  text: 'Latest purchases across active storefronts.',
  empty: { title: 'No orders yet', text: 'Orders will appear here as customers check out.' },
  viewAll: 'View all orders',
}
