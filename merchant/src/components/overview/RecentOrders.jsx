import { MdArrowForward } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../config/currency.js'
import { ORDER_STATUSES } from '../../config/merchantContent.js'
import { RECENT_ORDERS } from '../../config/overviewContent.js'
import { formatPlaced } from '../../utils/format.js'
import Badge from '../Badge.jsx'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

function OrderCard({ order: { id, status, item, total, area, placedAt } }) {
  const { label, tone } = ORDER_STATUSES[status]

  return (
    <li className='p-4 rounded-md bg-inset flex flex-col gap-2'>
      <div className='flex items-center justify-between gap-2'>
        <span className='text-sm font-semibold text-accent'>{id}</span>
        <Badge tone={tone}>{label}</Badge>
      </div>
      <div className='flex items-baseline justify-between gap-3'>
        <span className='font-display text-lg text-ink leading-snug truncate'>{item}</span>
        <span className='font-display text-lg text-ink shrink-0'>{formatPrice(total)}</span>
      </div>
      <span className='text-xs text-outline'>
        {area} • {formatPlaced(placedAt)}
      </span>
    </li>
  )
}

// The latest orders as cards.
function RecentOrders({ orders }) {
  const viewAll = (
    <Link to='/orders' className='inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline'>
      {RECENT_ORDERS.viewAll}
      <MdArrowForward aria-hidden='true' />
    </Link>
  )

  return (
    <Panel title={RECENT_ORDERS.title} aside={viewAll} className='flex-1'>
      {orders.length === 0 ? (
        <EmptyState {...RECENT_ORDERS.empty} />
      ) : (
        <ul className='flex flex-col gap-3'>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
    </Panel>
  )
}

export default RecentOrders
