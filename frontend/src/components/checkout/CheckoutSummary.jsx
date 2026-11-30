import { Link } from 'react-router-dom'
import { MdArrowForward } from 'react-icons/md'
import { formatPrice } from '../../config/currency.js'
import ItemImage from '../cart/ItemImage.jsx'
import OrderTotals from '../cart/OrderTotals.jsx'
import FormStatus from '../FormStatus.jsx'
import PrimaryButton from '../PrimaryButton.jsx'

function CheckoutSummary({ items, itemCount, subtotal, message }) {
  return (
    <section className='flex flex-col gap-6 p-6 lg:p-8 bg-surface border border-line rounded-lg shadow-lg shadow-black/5'>
      <div className='flex items-start justify-between gap-4'>
        <h2 className='font-display text-headline-md text-ink'>Your order</h2>
        <Link to='/cart' className='text-label-md uppercase text-accent hover:underline'>
          Edit bag
        </Link>
      </div>

      <ul className='flex flex-col divide-y divide-line'>
        {items.map(({ id, name, image, size, price, quantity }) => (
          <li key={id} className='flex items-center gap-4 py-4 first:pt-0 last:pb-0'>
            <ItemImage src={image} name={name} className='w-16 h-20 shrink-0' />
            <div className='flex flex-col gap-0.5 min-w-0 flex-1'>
              <span className='font-display text-headline-sm text-ink truncate'>{name}</span>
              <span className='text-body-sm text-muted'>
                {size && `Size ${size} · `}Qty {quantity}
              </span>
            </div>
            <span className='text-body-md text-ink'>{formatPrice(price * quantity)}</span>
          </li>
        ))}
      </ul>

      <OrderTotals itemCount={itemCount} subtotal={subtotal} />

      <PrimaryButton>
        <span className='inline-flex items-center gap-2'>
          Place order
          <MdArrowForward className='text-[18px]' aria-hidden='true' />
        </span>
      </PrimaryButton>
      <FormStatus message={message} />
    </section>
  )
}

export default CheckoutSummary
