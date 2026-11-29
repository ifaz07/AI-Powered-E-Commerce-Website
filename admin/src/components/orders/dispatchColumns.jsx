import { MdOutlinePlace } from 'react-icons/md'
import { ORDER_ACTION_LABELS, ORDER_COLUMNS } from '../../config/ordersContent.js'
import { NOT_AVAILABLE, ORDER_STATUSES } from '../../config/adminContent.js'
import { formatPrice } from '../../config/currency.js'
import Badge from '../Badge.jsx'

export const dispatchColumns = [
  {
    key: 'item',
    label: ORDER_COLUMNS[0],
    render: (o) => (
      <div className='flex items-center gap-3'>
        <div className='min-w-0'>
          <div className='flex items-center gap-2'>
            <span className='font-display text-lg text-ink'>{o.id}</span>
            {o.tag && <span className='px-1.5 py-0.5 text-[11px] uppercase tracking-wider rounded-sm bg-accent-soft text-accent'>{o.tag}</span>}
          </div>
          <div className='text-ink'>{o.item}</div>
          <div className='text-xs text-outline'>{o.merchant}</div>
        </div>
      </div>
    ),
  },
  {
    key: 'patron',
    label: ORDER_COLUMNS[1],
    render: (o) => (
      <>
        <div className='text-ink font-medium'>{o.patron}</div>
        <div className='flex items-center gap-1 text-muted'>
          <MdOutlinePlace className='text-[16px] text-outline shrink-0' aria-hidden='true' />
          {o.area}
        </div>
        {o.address && <div className='text-xs text-outline'>{o.address}</div>}
      </>
    ),
  },
  {
    key: 'settlement',
    label: ORDER_COLUMNS[2],
    align: 'right',
    render: (o) => (
      <>
        <div className='font-display text-lg text-ink'>{formatPrice(o.total)}</div>
        <div className='text-xs text-accent'>{o.method}</div>
        {o.settlement && <div className='text-xs text-outline'>{o.settlement}</div>}
      </>
    ),
  },
  {
    key: 'carrier',
    label: ORDER_COLUMNS[3],
    render: (o) => (
      <>
        <div className='text-ink font-medium'>{o.carrier}</div>
        {o.escort && <div className='text-xs text-muted'>{o.escort}</div>}
        {o.carrierRole && <div className='text-xs text-outline'>{o.carrierRole}</div>}
      </>
    ),
  },
  {
    key: 'status',
    label: ORDER_COLUMNS[4],
    render: (o) => (
      <>
        <Badge tone={ORDER_STATUSES[o.status].tone}>{ORDER_STATUSES[o.status].label}</Badge>
        {o.statusNote && <div className='text-xs text-outline mt-1'>{o.statusNote}</div>}
      </>
    ),
  },
  {
    key: 'actions',
    label: ORDER_COLUMNS[5],
    align: 'right',
    render: (o) => (
      <button type='button' disabled title={NOT_AVAILABLE} className='px-3 py-1.5 rounded-md bg-tonal text-xs font-semibold uppercase tracking-widest text-muted opacity-60 cursor-not-allowed'>
        {ORDER_ACTION_LABELS[o.status]}
      </button>
    ),
  },
]
