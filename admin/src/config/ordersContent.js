import { daysSince } from '../utils/format.js'

export const ORDERS_PAGE = {
  eyebrow: 'Consignment Operations Bureau',
  title: 'Orders, Logistics & White-Glove Dispatches',
  text: 'Fulfilment tracking, courier handovers and settlement pipelines across artisan hubs.',
  export: 'Export manifest',
  allStatuses: 'All statuses',
  allHubs: 'All hubs',
  noun: 'consignments',
  empty: { title: 'No consignments yet', text: 'Orders will appear here as customers check out.' },
  noMatch: { title: 'No consignments match', text: 'Try a different tab, status or hub.' },
}

export const ORDER_RANGES = [
  { id: 'all', label: 'All time' },
  { id: 'today', label: 'Today' },
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'Month to date' },
]

export const ORDER_TABS = [
  { id: 'all', label: 'All dispatches', test: () => true },
  { id: 'white-glove', label: 'White-glove escort', test: (o) => o.channel === 'white-glove' },
  { id: 'inspection', label: 'Hand-inspection', test: (o) => o.channel === 'inspection' },
  { id: 'delivered', label: 'Delivered today', test: (o) => o.status === 'delivered' && Boolean(o.deliveredAt) && daysSince(o.deliveredAt) === 0 },
  { id: 'transit', label: 'Dispatched', test: (o) => o.status === 'transit' },
]

export const ORDER_COLUMNS = ['Consignment / item', 'Patron & destination', 'Settlement', 'Carrier & escort', 'Dispatch status', 'Actions']

export const ORDER_KPIS = {
  inFlight: 'Active in-flight',
  volume: 'Daily gross volume',
  sla: 'On-time dispatch SLA',
  escrow: 'In-transit returns / escrow',
}

export const ROUTES_PANEL = {
  eyebrow: 'Territory logistics',
  title: 'Dispatch route distribution',
  subtitle: 'Regional corridors',
  empty: { title: 'No routes yet', text: 'Corridors appear once consignments have a region.' },
}

export const CARRIERS_PANEL = {
  eyebrow: 'SLA & fleet efficiency',
  title: 'Carrier scorecards',
  empty: { title: 'No carriers yet', text: 'Carrier performance appears once dispatches are delivered.' },
}

export const ORDER_ACTION_LABELS = {
  transit: 'Live track',
  delivered: 'Receipt',
  packaging: 'Print slip',
  inspection: 'Live track',
  loom: 'View order',
  processing: 'View order',
  confirmed: 'View order',
}
