import { MdOutlinePlace, MdVerified, MdVisibility } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { MERCHANT_COLUMNS } from '../../config/merchantsContent.js'
import { MERCHANT_STATUSES } from '../../config/adminContent.js'
import { formatPrice } from '../../config/currency.js'
import Avatar from '../Avatar.jsx'
import Badge from '../Badge.jsx'
import Switch from '../Switch.jsx'

const quiet = (merchant) => (merchant.revenue === 0 ? 'text-outline' : 'text-ink')

const storefront = (merchant) => <Switch checked={merchant.live} label={merchant.live ? 'Storefront live' : 'Storefront not live'} />

const needsReview = (merchant) => merchant.status === 'pending' || merchant.status === 'info'

// Columns for the full directory on the Merchants page.
export const directoryColumns = [
  {
    key: 'merchant',
    label: MERCHANT_COLUMNS[0],
    render: (m) => (
      <div className='flex items-center gap-3'>
        <Avatar name={m.name} />
        <div>
          <div className='flex items-center gap-1.5 font-display text-lg text-ink leading-tight'>
            {m.name}
            {m.verified && <MdVerified className='text-[16px] text-accent' aria-label='Verified' />}
          </div>
          <div className='text-xs text-outline'>
            ID: {m.code}
            {m.established && ` • Est. ${m.established}`}
          </div>
        </div>
      </div>
    ),
  },
  { key: 'guild', label: MERCHANT_COLUMNS[1], render: (m) => <span className='inline-block px-2 py-1 rounded-sm bg-tonal text-muted'>{m.category}</span> },
  {
    key: 'hub',
    label: MERCHANT_COLUMNS[2],
    render: (m) => (
      <span className='inline-flex items-center gap-1.5 text-ink'>
        <MdOutlinePlace className='text-[18px] text-outline' aria-hidden='true' />
        {m.hub}
      </span>
    ),
  },
  {
    key: 'artisan',
    label: MERCHANT_COLUMNS[3],
    render: (m) => (
      <>
        <div className='text-ink'>{m.artisan}</div>
        <div className='text-xs text-outline'>{m.artisanRole}</div>
      </>
    ),
  },
  { key: 'skus', label: MERCHANT_COLUMNS[4], align: 'center', render: (m) => <span className='inline-block min-w-8 px-2 py-0.5 rounded-sm bg-tonal font-mono text-ink'>{m.skus}</span> },
  { key: 'revenue', label: MERCHANT_COLUMNS[5], align: 'right', render: (m) => <span className={`font-mono ${quiet(m)}`}>{formatPrice(m.revenue)}</span> },
  { key: 'storefront', label: MERCHANT_COLUMNS[6], align: 'center', render: storefront },
  { key: 'status', label: MERCHANT_COLUMNS[7], render: (m) => <Badge tone={MERCHANT_STATUSES[m.status].tone}>{MERCHANT_STATUSES[m.status].guildLabel}</Badge> },
  {
    key: 'action',
    label: MERCHANT_COLUMNS[8],
    align: 'right',
    render: (m) =>
      needsReview(m) && m.applicationId ? (
        <Link to={`/applications?application=${encodeURIComponent(m.applicationId)}`} className='text-xs font-semibold uppercase tracking-widest text-terracotta hover:underline'>
          Inspect
        </Link>
      ) : null,
  },
]

// Columns for the compact directory on the Overview page. onReview opens an application in the side panel.
export const overviewColumns = (reviewingId, onReview) => [
  {
    key: 'merchant',
    label: 'Merchant',
    render: (m) => (
      <>
        <div className='font-medium text-ink'>{m.name}</div>
        <div className='text-xs text-outline'>{m.hub}</div>
      </>
    ),
  },
  { key: 'category', label: 'Category', render: (m) => <span className='text-muted'>{m.category}</span> },
  { key: 'skus', label: 'Products', align: 'center', render: (m) => <span className={`font-mono ${quiet(m)}`}>{m.skus}</span> },
  { key: 'revenue', label: '30-day revenue', align: 'right', render: (m) => <span className={`font-mono ${quiet(m)}`}>{formatPrice(m.revenue)}</span> },
  { key: 'storefront', label: 'Storefront', align: 'center', render: storefront },
  { key: 'status', label: 'Status', render: (m) => <Badge tone={MERCHANT_STATUSES[m.status].tone}>{MERCHANT_STATUSES[m.status].label}</Badge> },
  {
    key: 'action',
    label: 'Action',
    align: 'right',
    render: (m) => {
      if (!m.applicationId) return null
      if (m.applicationId === reviewingId) return <span className='px-2 py-0.5 rounded-md bg-accent text-white text-xs font-medium tracking-wide'>Reviewing</span>
      return (
        <button
          type='button'
          aria-label={`Review ${m.name}`}
          title='Review application'
          onClick={(e) => {
            e.stopPropagation()
            onReview(m.applicationId)
          }}
          className='p-1.5 rounded-md hover:bg-hover text-muted hover:text-ink transition-colors cursor-pointer'
        >
          <MdVisibility className='text-[20px]' aria-hidden='true' />
        </button>
      )
    },
  },
]
