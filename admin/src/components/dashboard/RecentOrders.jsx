import { MdArrowForward } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { ORDER_STATUSES } from '../../config/adminContent.js'
import { formatPrice } from '../../config/currency.js'
import { RECENT_ORDERS } from '../../config/overviewContent.js'
import Badge from '../Badge.jsx'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

function OrderCard({ order }) {
  const { id, status, item, patron, area, total, method } = order
  const { label, tone } = ORDER_STATUSES[status]

  return (
    <li className='p-4 rounded-md bg-inset flex flex-col justify-between gap-3 hover:shadow-sm transition-shadow'>
      <div>
        <div className='flex items-center justify-between mb-2'>
          <span className='font-mono text-sm font-semibold text-accent'>{id}</span>
          <Badge tone={tone}>{label}</Badge>
        </div>
        <div className='font-display text-lg text-ink font-medium leading-snug'>{item}</div>
        <div className='text-sm text-outline mt-1'>
          {patron} • {area}
        </div>
      </div>
      <div className='pt-2.5 border-t border-line flex items-center justify-between text-sm'>
        <span className='font-mono font-semibold text-ink'>{formatPrice(total)}</span>
        <span className='px-2 py-0.5 rounded-sm bg-surface border border-line text-xs font-medium text-outline'>{method}</span>
      </div>
    </li>
  )
}

// The latest orders as cards.
function RecentOrders({ orders, className }) {
  const viewAll = (
    <Link to='/orders' className='inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline'>
      {RECENT_ORDERS.viewAll}
      <MdArrowForward aria-hidden='true' />
    </Link>
  )

  return (
    <Panel title={RECENT_ORDERS.title} text={RECENT_ORDERS.text} aside={viewAll} className={className}>
      {orders.length === 0 ? (
        <EmptyState {...RECENT_ORDERS.empty} />
      ) : (
        <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
    </Panel>
  )
}

export default RecentOrders
