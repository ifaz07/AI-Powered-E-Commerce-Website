import { MdOutlineCalendarMonth, MdOutlineChat, MdOutlineInventory2, MdOutlineLock } from 'react-icons/md'
import { TIERS, VAULT } from '../../config/customersContent.js'
import { NOT_AVAILABLE } from '../../config/adminContent.js'
import { formatPrice } from '../../config/currency.js'
import { labelClass } from '../../config/ui.js'
import { whatsappLink } from '../../utils/format.js'
import Badge from '../Badge.jsx'
import Button from '../Button.jsx'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

// A private summary of one patron. Each block appears only when there is something real to show.
function PatronVault({ customer, className }) {
  if (!customer) {
    return (
      <Panel className={className}>
        <EmptyState {...VAULT.empty} />
      </Panel>
    )
  }

  const { name, hub, tier, ltv, orders, favoriteAtelier, sizing, wishlist = [], notes, phone } = customer
  const chat = phone ? whatsappLink(phone) : ''

  return (
    <Panel className={className}>
      <div className='flex items-start justify-between gap-3'>
        <div className='min-w-0'>
          <p className='flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted'>
            <MdOutlineLock className='text-[16px]' aria-hidden='true' />
            {VAULT.eyebrow}
          </p>
          <h2 className='font-display text-3xl text-ink mt-1'>{name}</h2>
          {hub && <p className='text-sm text-muted'>{hub}</p>}
        </div>
        <Badge tone={TIERS[tier].tone}>{TIERS[tier].label}</Badge>
      </div>

      <dl className='grid grid-cols-2 gap-4 p-4 rounded-md bg-inset'>
        <div>
          <dt className={labelClass}>{VAULT.lifetime}</dt>
          <dd className='font-display text-2xl text-ink mt-1'>{formatPrice(ltv)}</dd>
          <dd className='text-xs text-outline'>
            {orders} completed {orders === 1 ? 'order' : 'orders'}
          </dd>
        </div>
        <div>
          <dt className={labelClass}>{VAULT.preferred}</dt>
          <dd className='text-ink font-medium mt-1'>{favoriteAtelier || '—'}</dd>
        </div>
      </dl>

      <section className='flex flex-col gap-3'>
        <h3 className={labelClass}>{VAULT.sizing}</h3>
        {sizing ? (
          <dl className='grid grid-cols-3 gap-2'>
            {VAULT.sizingFields.map(({ id, label }) => (
              <div key={id} className='p-3 rounded-md bg-inset text-center'>
                <dt className='text-xs text-outline'>{label}</dt>
                <dd className='font-display text-xl text-ink'>{sizing[id] || '—'}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className='text-sm text-muted'>{VAULT.noSizing}</p>
        )}
      </section>

      <section className='flex flex-col gap-3'>
        <h3 className={labelClass}>{VAULT.wishlist}</h3>
        {wishlist.length === 0 ? (
          <p className='text-sm text-muted'>{VAULT.noWishlist}</p>
        ) : (
          <ul className='flex flex-col gap-2'>
            {wishlist.map(({ id, name: itemName, note, price, image }) => (
              <li key={id} className='flex items-center gap-3 p-2.5 rounded-md bg-inset'>
                {image ? <img src={image} alt='' loading='lazy' className='w-14 h-14 rounded-md object-cover' /> : <MdOutlineInventory2 className='w-14 h-14 p-3 text-outline' aria-hidden='true' />}
                <div className='min-w-0 text-sm'>
                  <div className='font-display text-lg text-ink truncate'>{itemName}</div>
                  {note && <div className='text-xs text-outline'>{note}</div>}
                  {price !== undefined && <div className='text-accent'>{formatPrice(price)}</div>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className='flex flex-col gap-2'>
        <h3 className={labelClass}>{VAULT.notes}</h3>
        <p className={`p-3 rounded-md bg-inset text-sm ${notes ? 'italic text-muted' : 'text-outline'}`}>{notes || VAULT.noNotes}</p>
      </section>

      <div className='flex flex-col gap-2.5'>
        {chat ? (
          <a href={chat} target='_blank' rel='noopener noreferrer' className='inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-ink text-white text-sm font-semibold tracking-wide hover:bg-black transition-colors'>
            <MdOutlineChat className='text-[20px]' aria-hidden='true' />
            {VAULT.whatsapp}
          </a>
        ) : (
          <Button disabled title={VAULT.noPhone} icon={MdOutlineChat} className='w-full'>
            {VAULT.whatsapp}
          </Button>
        )}
        <div className='grid grid-cols-2 gap-2.5'>
          <Button variant='secondary' icon={MdOutlineCalendarMonth} disabled title={NOT_AVAILABLE}>
            {VAULT.book}
          </Button>
          <Button variant='secondary' disabled title={NOT_AVAILABLE}>
            {VAULT.complete}
          </Button>
        </div>
      </div>
    </Panel>
  )
}

export default PatronVault
