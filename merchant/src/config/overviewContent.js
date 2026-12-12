import { MdOutlineCheckroom, MdOutlineInventory2, MdOutlineLocalShipping, MdOutlinePayments } from 'react-icons/md'

export const OVERVIEW = {
  title: 'Overview',
  text: 'Your sales, orders and pieces at a glance.',
  addProduct: 'Add product',
}

// days is the length of the period and bucketDays the width of one bar. axis is how a bar's date is written.
export const RANGES = [
  { id: 'week', label: 'Last 7 days', days: 7, bucketDays: 1, unit: 'day', axis: { weekday: 'short' } },
  { id: 'month', label: 'Last 30 days', days: 30, bucketDays: 1, unit: 'day', axis: { day: 'numeric', month: 'short' } },
  { id: 'quarter', label: 'Last 13 weeks', days: 91, bucketDays: 7, unit: 'week', axis: { day: 'numeric', month: 'short' } },
]

export const KPI_CARDS = {
  revenue: { label: 'Revenue', icon: MdOutlinePayments },
  orders: { label: 'Open orders', icon: MdOutlineLocalShipping, tone: 'terracotta' },
  live: { label: 'Live pieces', icon: MdOutlineCheckroom, tone: 'tertiary' },
  lowStock: { label: 'Low stock', icon: MdOutlineInventory2, tone: 'terracotta' },
}

export const SALES_PANEL = {
  title: 'Sales',
  empty: { title: 'No sales yet', text: 'Sales appear here once customers order your pieces.' },
}

export const TOP_PIECES = {
  title: 'Top-selling pieces',
  text: 'Ranked by sales in the chosen period.',
  columns: { piece: 'Piece', sold: 'Sold', revenue: 'Revenue' },
  empty: { title: 'No pieces sold yet', text: 'Your best sellers appear here after the first orders.' },
}

export const RECENT_ORDERS = {
  title: 'Recent orders',
  viewAll: 'Manage all orders',
  empty: { title: 'No orders yet', text: 'New orders appear here as customers check out.' },
}
