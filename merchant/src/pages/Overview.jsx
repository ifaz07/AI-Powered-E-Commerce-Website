import { useMemo, useState } from 'react'
import { MdAdd } from 'react-icons/md'
import Button from '../components/Button.jsx'
import RecentOrders from '../components/overview/RecentOrders.jsx'
import SalesChart from '../components/overview/SalesChart.jsx'
import TopPieces from '../components/overview/TopPieces.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import { formatPrice } from '../config/currency.js'
import { LOW_STOCK_LIMIT } from '../config/productsContent.js'
import { KPI_CARDS, OVERVIEW, RANGES } from '../config/overviewContent.js'
import { useOrders } from '../hooks/useOrders.js'
import { useProducts } from '../hooks/useProducts.js'
import { formatCount } from '../utils/format.js'
import { orderStats, ordersInWindow, productStats, salesSeries, salesSummary, topPieces } from '../utils/stats.js'

const RECENT_COUNT = 3
const TOP_COUNT = 4

function Overview() {
  const [rangeId, setRangeId] = useState('week')
  const orders = useOrders()
  const products = useProducts()
  const range = RANGES.find(({ id }) => id === rangeId)

  const sales = useMemo(() => salesSummary(orders, range.days), [orders, range])
  const series = useMemo(() => salesSeries(orders, range.days, range.bucketDays), [orders, range])
  const pieces = useMemo(() => topPieces(ordersInWindow(orders, range.days), products, TOP_COUNT), [orders, products, range])
  const orderTotals = useMemo(() => orderStats(orders), [orders])
  const productTotals = useMemo(() => productStats(products), [products])
  const recent = useMemo(() => [...orders].sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt)).slice(0, RECENT_COUNT), [orders])

  const cards = [
    {
      ...KPI_CARDS.revenue,
      value: formatPrice(sales.current),
      badge: sales.change === null ? undefined : `${sales.change > 0 ? '+' : ''}${sales.change}%`,
      note: sales.change === null ? undefined : 'Against the period before',
    },
    { ...KPI_CARDS.orders, value: formatCount(orderTotals.open), note: `${formatCount(orderTotals.awaitingPack)} waiting to be packed` },
    { ...KPI_CARDS.live, value: formatCount(productTotals.live), note: `${formatCount(productTotals.draft)} in draft` },
    {
      ...KPI_CARDS.lowStock,
      value: formatCount(productTotals.lowStock),
      note: `${formatCount(productTotals.outOfStock)} out of stock • low is ${LOW_STOCK_LIMIT} or fewer`,
    },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading
        title={OVERVIEW.title}
        text={OVERVIEW.text}
        actions={
          <>
            <Segmented label='Period' options={RANGES} value={rangeId} onChange={setRangeId} />
            <Button to='/products' icon={MdAdd}>
              {OVERVIEW.addProduct}
            </Button>
          </>
        }
      />

      <StatGrid cards={cards} />

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10'>
        <div className='lg:col-span-8 min-w-0 flex flex-col'>
          <SalesChart series={series} range={range} />
        </div>
        <div className='lg:col-span-4 min-w-0 flex flex-col'>
          <RecentOrders orders={recent} />
        </div>
      </div>

      <TopPieces pieces={pieces} />
    </div>
  )
}

export default Overview
