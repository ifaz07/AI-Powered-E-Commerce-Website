import { useMemo } from 'react'
import DataTable from '../components/DataTable.jsx'
import ExportButton from '../components/ExportButton.jsx'
import { orderColumns } from '../components/orders/orderColumns.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import SearchInput from '../components/SearchInput.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import { formatPrice } from '../config/currency.js'
import { ORDER_STATUSES } from '../config/merchantContent.js'
import { ORDER_KPIS, ORDER_TABS, ORDERS_PAGE } from '../config/ordersContent.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { useOrders } from '../hooks/useOrders.js'
import { formatCount, orDash } from '../utils/format.js'
import { orderStats } from '../utils/stats.js'

const tabTests = Object.fromEntries(ORDER_TABS.map(({ id, test }) => [id, test]))

const searchText = (o) => `${o.id} ${o.customer} ${o.area} ${o.item}`.toLowerCase()

const match = (order, { tab, query }) => tabTests[tab](order) && (!query || searchText(order).includes(query))

const compare = (a, b) => new Date(b.placedAt) - new Date(a.placedAt)

const exportColumns = [
  { label: 'Order', value: (o) => o.id },
  { label: 'Placed', value: (o) => o.placedAt },
  { label: 'Client', value: (o) => o.customer },
  { label: 'Area', value: (o) => o.area },
  { label: 'Piece', value: (o) => o.item },
  { label: 'Quantity', value: (o) => o.quantity },
  { label: 'Amount (BDT)', value: (o) => o.total },
  { label: 'Payment', value: (o) => o.method },
  { label: 'Status', value: (o) => ORDER_STATUSES[o.status].label },
]

function Orders() {
  const orders = useOrders()
  const stats = useMemo(() => orderStats(orders), [orders])
  const counts = useMemo(() => countByTab(orders, ORDER_TABS), [orders])
  const { filters, setFilter, matching, visible, page, setPage, total, pageSize } = useListView(orders, {
    initial: { tab: 'all', query: '' },
    match,
    compare,
  })

  const cards = [
    {
      ...ORDER_KPIS.onTime,
      value: orDash(stats.onTimeRate, (rate) => `${rate}%`),
      note: stats.rated > 0 ? `From ${formatCount(stats.rated)} delivered ${stats.rated === 1 ? 'order' : 'orders'}` : undefined,
    },
    {
      ...ORDER_KPIS.payout,
      value: formatPrice(stats.payoutDue),
      note: `${formatCount(stats.payoutOrders)} ${stats.payoutOrders === 1 ? 'order' : 'orders'} clearing`,
    },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading title={ORDERS_PAGE.title} text={ORDERS_PAGE.text} />

      <StatGrid cards={cards} cols={2} />

      <Panel className='flex-1'>
        <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
          <Segmented
            variant='tabs'
            label='Order stage'
            value={filters.tab}
            onChange={(tab) => setFilter('tab', tab)}
            options={ORDER_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
          />
          <div className='flex flex-col sm:flex-row gap-3'>
            <SearchInput
              label={ORDERS_PAGE.searchLabel}
              placeholder={ORDERS_PAGE.searchPlaceholder}
              onChange={(e) => setFilter('query', e.target.value.trim().toLowerCase())}
              className='sm:w-80'
            />
            <ExportButton label={ORDERS_PAGE.export} filename='manifest.csv' columns={exportColumns} rows={matching} />
          </div>
        </div>
        <DataTable columns={orderColumns} rows={visible} rowKey={(o) => o.id} minWidth={960} empty={orders.length === 0 ? ORDERS_PAGE.empty : ORDERS_PAGE.noMatch} />
        <Pagination page={page} total={total} pageSize={pageSize} noun={ORDERS_PAGE.noun} onPage={setPage} />
      </Panel>
    </div>
  )
}

export default Orders
