import { MdOutlineAccountBalanceWallet, MdOutlineTimer } from 'react-icons/md'

export const ORDERS_PAGE = {
  title: 'Orders and dispatches',
  text: 'Pack, hand over and track every order from one list.',
  searchLabel: 'Filter orders',
  searchPlaceholder: 'Filter by order, client, area or piece...',
  export: 'Export manifest',
  noun: 'orders',
  empty: { title: 'No orders yet', text: 'Orders appear here as customers check out.' },
  noMatch: { title: 'No orders match', text: 'Try a different tab or search.' },
}

export const ORDER_TABS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'pending', label: 'Pending', test: (o) => o.status === 'pending' },
  { id: 'packed', label: 'Packed', test: (o) => o.status === 'packed' },
  { id: 'transit', label: 'In transit', test: (o) => o.status === 'transit' },
  { id: 'delivered', label: 'Delivered', test: (o) => o.status === 'delivered' },
]

export const ORDER_COLUMNS = { order: 'Order', client: 'Client', piece: 'Piece', amount: 'Amount', payment: 'Payment', status: 'Status', action: 'Action' }

export const ORDER_ACTIONS = {
  pending: 'Mark packed',
  packed: 'Print label',
  transit: 'Print label',
  delivered: 'View receipt',
}

export const ORDER_KPIS = {
  onTime: { label: 'On-time dispatch', icon: MdOutlineTimer },
  payout: { label: 'Awaiting payout', icon: MdOutlineAccountBalanceWallet, tone: 'tertiary' },
}
