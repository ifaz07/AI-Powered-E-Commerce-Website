import { formatPrice } from '../../config/currency.js'
import { NOT_AVAILABLE, ORDER_STATUSES } from '../../config/merchantContent.js'
import { ORDER_ACTIONS, ORDER_COLUMNS } from '../../config/ordersContent.js'
import { formatPlaced } from '../../utils/format.js'
import Badge from '../Badge.jsx'
import Thumb from '../Thumb.jsx'

export const orderColumns = [
  {
    key: 'order',
    label: ORDER_COLUMNS.order,
    render: ({ id, placedAt }) => (
      <>
        <div className='font-semibold text-ink'>{id}</div>
        <div className='text-xs text-outline'>{formatPlaced(placedAt)}</div>
      </>
    ),
  },
  {
    key: 'client',
    label: ORDER_COLUMNS.client,
    render: ({ customer, area }) => (
      <>
        <div className='font-medium text-ink'>{customer}</div>
        <div className='text-xs text-outline'>{area}</div>
      </>
    ),
  },
  {
    key: 'piece',
    label: ORDER_COLUMNS.piece,
    render: ({ item, variant, image }) => (
      <div className='flex items-center gap-3.5'>
        <Thumb src={image} />
        <div className='min-w-0'>
          <div className='font-display text-lg text-ink truncate'>{item}</div>
          {variant && <div className='text-xs uppercase tracking-wider text-outline'>{variant}</div>}
        </div>
      </div>
    ),
  },
  { key: 'amount', label: ORDER_COLUMNS.amount, align: 'right', render: ({ total }) => <span className='font-semibold text-ink'>{formatPrice(total)}</span> },
  { key: 'payment', label: ORDER_COLUMNS.payment, render: ({ method }) => <span className='px-2 py-0.5 rounded-sm bg-tonal text-xs font-medium text-muted'>{method}</span> },
  {
    key: 'status',
    label: ORDER_COLUMNS.status,
    render: ({ status }) => <Badge tone={ORDER_STATUSES[status].tone}>{ORDER_STATUSES[status].label}</Badge>,
  },
  {
    key: 'action',
    label: ORDER_COLUMNS.action,
    align: 'right',
    render: ({ status }) => (
      <button type='button' disabled title={NOT_AVAILABLE} className='px-3 py-1.5 rounded-md bg-tonal text-xs font-semibold uppercase tracking-widest text-muted opacity-60 cursor-not-allowed'>
        {ORDER_ACTIONS[status]}
      </button>
    ),
  },
]
