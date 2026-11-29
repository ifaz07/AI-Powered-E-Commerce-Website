import { CUSTOMER_COLUMNS, TIERS } from '../../config/customersContent.js'
import { formatPrice } from '../../config/currency.js'
import { daysAgo } from '../../utils/format.js'
import Avatar from '../Avatar.jsx'
import Badge from '../Badge.jsx'

export const patronColumns = [
  {
    key: 'patron',
    label: CUSTOMER_COLUMNS[0],
    render: (c) => (
      <div className='flex items-center gap-3'>
        <Avatar name={c.name} />
        <div className='min-w-0'>
          <div className='font-medium text-ink'>{c.name}</div>
          <div className='text-xs text-outline truncate'>{c.email}</div>
          <div className='text-xs text-outline'>{c.phone}</div>
        </div>
      </div>
    ),
  },
  {
    key: 'tier',
    label: CUSTOMER_COLUMNS[1],
    render: (c) => (
      <div className='flex flex-col items-start gap-1.5'>
        <span className='text-ink'>{c.hub}</span>
        <Badge tone={TIERS[c.tier].tone}>{TIERS[c.tier].label}</Badge>
      </div>
    ),
  },
  {
    key: 'ltv',
    label: CUSTOMER_COLUMNS[2],
    align: 'right',
    render: (c) => (
      <>
        <div className='font-display text-lg text-ink'>{formatPrice(c.ltv)}</div>
        <div className='text-xs uppercase tracking-wider text-outline'>
          {c.orders} {c.orders === 1 ? 'order' : 'orders'}
        </div>
      </>
    ),
  },
  { key: 'atelier', label: CUSTOMER_COLUMNS[3], render: (c) => (c.favoriteAtelier ? <span className='inline-block px-2 py-1 rounded-sm bg-tonal text-muted'>{c.favoriteAtelier}</span> : null) },
  {
    key: 'last',
    label: CUSTOMER_COLUMNS[4],
    render: (c) =>
      c.lastItem ? (
        <>
          <div className='text-ink'>{c.lastItem}</div>
          <div className='text-xs text-terracotta'>Acquired {daysAgo(c.lastAt)}</div>
        </>
      ) : null,
  },
]
