// Words and lists shared by more than one page. Page-only words live in the other *Content.js files.
export const STUDIO_NAME = 'Merchant Studio'

export const MERCHANT_NAV = [
  { id: 'overview', label: 'Overview', to: '/' },
  { id: 'collection', label: 'Collection', to: '/collection' },
  { id: 'products', label: 'Add product', to: '/products' },
  { id: 'orders', label: 'Orders', to: '/orders' },
]

export const FOOTER_TEXT = 'OneCart Merchant Network'

export const LOGIN = {
  title: 'Merchant sign in',
  text: 'Sign in with your OneCart account to open your studio.',
}

export const NOT_AVAILABLE = 'This action is not available until its service is connected.'

export const ORDER_STATUSES = {
  pending: { label: 'Pending pack', tone: 'terracotta' },
  packed: { label: 'Ready for courier', tone: 'accent' },
  transit: { label: 'Dispatched', tone: 'info' },
  delivered: { label: 'Delivered', tone: 'neutral' },
}
