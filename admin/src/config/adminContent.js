// Words and lists shared by more than one admin page. Page-only words live in the other *Content.js files.
export const ADMIN_NAV = [
  { id: 'overview', label: 'Overview', to: '/' },
  { id: 'merchants', label: 'Merchants', to: '/merchants', count: 'merchants' },
  { id: 'applications', label: 'Applications', to: '/applications', count: 'applications', alert: true },
  { id: 'orders', label: 'Orders & Dispatches', to: '/orders', count: 'orders' },
  { id: 'customers', label: 'Customers', to: '/customers', count: 'customers' },
  { id: 'settings', label: 'Settings', to: '/settings' },
]

export const TIME_RANGES = [
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'Month to date' },
]

export const SEARCH = {
  placeholder: 'Search merchants, orders, patrons...',
  hint: 'Search is not available yet.',
}

export const FOOTER_TEXT = 'OneCart Operations Network'

export const LOGIN = {
  title: 'Admin sign in',
  text: 'Sign in with your OneCart account to open the console.',
}

export const NOT_AVAILABLE = 'This action is not available until its service is connected.'

// "label" is the short name, "guildLabel" the name on the Merchants page.
export const MERCHANT_STATUSES = {
  approved: { label: 'Approved', guildLabel: 'Verified active', tone: 'accent' },
  pending: { label: 'Pending', guildLabel: 'Pending review', tone: 'terracotta' },
  info: { label: 'Info needed', guildLabel: 'Action requisite', tone: 'danger' },
  suspended: { label: 'Suspended', guildLabel: 'Suspended', tone: 'neutral' },
}

export const ORDER_STATUSES = {
  confirmed: { label: 'Confirmed', tone: 'info' },
  processing: { label: 'Processing', tone: 'terracotta' },
  loom: { label: 'Loom finishing', tone: 'neutral' },
  inspection: { label: 'Hand-inspection', tone: 'terracotta' },
  packaging: { label: 'Packaging & ribbon', tone: 'terracotta' },
  transit: { label: 'Out for delivery', tone: 'info' },
  delivered: { label: 'Delivered', tone: 'neutral' },
}
