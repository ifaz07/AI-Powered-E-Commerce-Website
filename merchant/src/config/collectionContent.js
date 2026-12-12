import { MdOutlineInventory2, MdOutlinePayments } from 'react-icons/md'
import { isLowStock, isOutOfStock } from '../utils/stats.js'

export const COLLECTION_PAGE = {
  title: 'Your collection',
  text: 'Everything in your store and how much of it is in stock.',
  add: 'Add product',
  searchLabel: 'Filter your collection',
  searchPlaceholder: 'Filter by name or category...',
  allCategories: 'All categories',
  noun: 'pieces',
  empty: { title: 'No pieces yet', text: 'Pieces you add appear here with their stock.', action: 'Add your first piece' },
  noMatch: { title: 'No pieces match', text: 'Try a different tab, category or search.' },
}

export const COLLECTION_TABS = [
  { id: 'all', label: 'All', test: () => true },
  { id: 'live', label: 'Live', test: (p) => p.status === 'live' },
  { id: 'draft', label: 'Draft', test: (p) => p.status === 'draft' },
  { id: 'hidden', label: 'Hidden', test: (p) => p.status === 'hidden' },
  { id: 'low', label: 'Low stock', test: isLowStock },
  { id: 'out', label: 'Out of stock', test: isOutOfStock },
]

export const COLLECTION_KPIS = {
  units: { label: 'Units in stock', icon: MdOutlineInventory2, note: 'Across your live pieces' },
  value: { label: 'Stock value', icon: MdOutlinePayments, tone: 'tertiary', note: 'At your selling prices' },
}

export const PIECE_CARD = {
  inStock: 'in stock',
  outOfStock: 'Out of stock',
  edit: 'Edit',
  hide: 'Hide',
  show: 'Show',
}
