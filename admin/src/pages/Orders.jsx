import { useMemo } from 'react'
import { MdOutlineLocalShipping, MdOutlinePayments, MdOutlineSecurity, MdOutlineTimer } from 'react-icons/md'
import CarrierScorecards from '../components/orders/CarrierScorecards.jsx'
import { dispatchColumns } from '../components/orders/dispatchColumns.jsx'
import RouteDistribution from '../components/orders/RouteDistribution.jsx'
import DataTable from '../components/DataTable.jsx'
import ExportButton from '../components/ExportButton.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import TextInput from '../components/TextInput.jsx'
import { ORDER_STATUSES } from '../config/adminContent.js'
import { formatPrice } from '../config/currency.js'
import { ORDER_KPIS, ORDER_RANGES, ORDER_TABS, ORDERS_PAGE } from '../config/ordersContent.js'
import { useCarriers } from '../hooks/useCarriers.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { useOrders } from '../hooks/useOrders.js'
import { formatCount, orDash } from '../utils/format.js'
import { inRange, orderStats } from '../utils/stats.js'

const tabTests = Object.fromEntries(ORDER_TABS.map(({ id, test }) => [id, test]))

const match = (order, { tab, range, status, hub }) =>
  tabTests[tab](order) && inRange(order.placedAt, range) && (!status || order.status === status) && (!hub || order.hub === hub)

const compare = (a, b) => new Date(b.placedAt) - new Date(a.placedAt)

const exportColumns = [
  { label: 'Order', value: (o) => o.id },
  { label: 'Item', value: (o) => o.item },
  { label: 'Merchant', value: (o) => o.merchant },
  { label: 'Patron', value: (o) => o.patron },
  { label: 'Destination', value: (o) => o.area },
  { label: 'Total (BDT)', value: (o) => o.total },
  { label: 'Payment method', value: (o) => o.method },
  { label: 'Carrier', value: (o) => o.carrier },
  { label: 'Status', value: (o) => ORDER_STATUSES[o.status].label },
  { label: 'Placed', value: (o) => o.placedAt },
]

function Orders() {
  const orders = useOrders()
  const carriers = useCarriers()
  const stats = useMemo(() => orderStats(orders), [orders])
  const hubs = useMemo(() => [...new Set(orders.map((o) => o.hub).filter(Boolean))].sort(), [orders])
  const counts = useMemo(() => countByTab(orders, ORDER_TABS), [orders])
  const { filters, setFilter, matching, visible, page, setPage, total, pageSize } = useListView(orders, {
    initial: { tab: 'all', range: 'all', status: '', hub: '' },
    match,
    compare,
  })

  const cards = [
    { label: ORDER_KPIS.inFlight, value: formatCount(stats.inFlight), unit: 'Orders', icon: MdOutlineLocalShipping, note: `${stats.white} white-glove • ${stats.inspection} inspection • ${stats.loom} loom` },
    { label: ORDER_KPIS.volume, value: formatPrice(stats.todayVolume), icon: MdOutlinePayments, tone: 'tertiary', note: "Today's orders" },
    { label: ORDER_KPIS.sla, value: orDash(stats.onTimeRate, (rate) => `${rate}%`), icon: MdOutlineTimer },
    { label: ORDER_KPIS.escrow, value: formatPrice(stats.escrow), icon: MdOutlineSecurity, tone: 'terracotta', note: `${stats.escrowItems} ${stats.escrowItems === 1 ? 'item' : 'items'} held` },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading
        eyebrow={ORDERS_PAGE.eyebrow}
        title={ORDERS_PAGE.title}
        text={ORDERS_PAGE.text}
        actions={
          <>
            <TextInput as='select' inline aria-label='Time range' value={filters.range} onChange={(e) => setFilter('range', e.target.value)}>
              {ORDER_RANGES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </TextInput>
            <TextInput as='select' inline aria-label='Status' value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
              <option value=''>{ORDERS_PAGE.allStatuses}</option>
              {Object.entries(ORDER_STATUSES).map(([id, { label }]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </TextInput>
            <TextInput as='select' inline aria-label='Hub' value={filters.hub} onChange={(e) => setFilter('hub', e.target.value)}>
              <option value=''>{ORDERS_PAGE.allHubs}</option>
              {hubs.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </TextInput>
            <ExportButton label={ORDERS_PAGE.export} filename='manifest.csv' columns={exportColumns} rows={matching} />
          </>
        }
      />

      <StatGrid cards={cards} />

      <Panel>
        <Segmented
          variant='tabs'
          label='Dispatch stage'
          value={filters.tab}
          onChange={(tab) => setFilter('tab', tab)}
          options={ORDER_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
        />
        <DataTable columns={dispatchColumns} rows={visible} rowKey={(o) => o.id} minWidth={1000} empty={orders.length === 0 ? ORDERS_PAGE.empty : ORDERS_PAGE.noMatch} />
        <Pagination page={page} total={total} pageSize={pageSize} noun={ORDERS_PAGE.noun} onPage={setPage} />
      </Panel>

      <div className='flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10'>
        <RouteDistribution orders={matching} />
        <CarrierScorecards carriers={carriers} />
      </div>
    </div>
  )
}

export default Orders
