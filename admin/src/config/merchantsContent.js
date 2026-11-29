export const MERCHANTS_PAGE = {
  eyebrow: ['OneCart Executive', 'Merchant Ecosystem', 'Directory Dossier'],
  title: 'Artisan Merchants',
  accent: '& Guild Partners',
  text: 'Manage approved workshops, active storefronts, catalogue counts and regional craft hubs across Bangladesh.',
  add: 'Add new merchant',
  guildAll: 'Craft guild: All',
  hubAll: 'Region: All hubs',
  filterPlaceholder: 'Filter current list...',
  bulk: 'Bulk visibility',
  export: 'Ledger export',
  noun: 'guild workshops',
  empty: { title: 'No merchants yet', text: 'Merchants will be listed here once they are approved.' },
  noMatch: { title: 'No merchants match', text: 'Try a different filter or clear the search.' },
}

export const MERCHANT_SORTS = [
  { id: 'revenue', label: 'Sort: Highest revenue' },
  { id: 'skus', label: 'Sort: Catalogue size' },
  { id: 'name', label: 'Sort: Alphabetical (A–Z)' },
  { id: 'recent', label: 'Sort: Recently added' },
]

export const MERCHANT_TABS = [
  { id: 'all', label: 'All merchants', test: () => true },
  { id: 'live', label: 'Live on storefront', test: (m) => m.live },
  { id: 'audit', label: 'Audit ongoing', test: (m) => m.status === 'pending' || m.status === 'info' },
  { id: 'inactive', label: 'Suspended / inactive', test: (m) => m.status === 'suspended' },
]

export const MERCHANT_COLUMNS = ['Merchant & workshop', 'Craft guild', 'Regional hub', 'Master artisan', 'SKUs', '30-day revenue', 'Storefront', 'Guild status', 'Action']

export const MERCHANT_KPIS = {
  active: 'Total active merchants',
  masters: 'Guild artisan network',
  revenue: '30-day guild revenue',
  catalogue: 'Average catalogue size',
}
