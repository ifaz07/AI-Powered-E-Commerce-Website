import { formatPrice } from '../../config/currency.js'

// The subtotal and total block shared by the bag and the checkout. Shipping and taxes come from the server.
function OrderTotals({ itemCount, subtotal }) {
  return (
    <>
      <dl className='flex flex-col gap-4 text-body-md'>
        <div className='flex justify-between gap-4'>
          <dt className='text-muted'>
            Subtotal ({itemCount} {itemCount === 1 ? 'piece' : 'pieces'})
          </dt>
          <dd className='text-ink'>{formatPrice(subtotal)}</dd>
        </div>
        <div className='flex justify-between gap-4'>
          <dt className='text-muted'>Shipping and taxes</dt>
          <dd className='text-ink'>Calculated at checkout</dd>
        </div>
      </dl>

      <div className='flex items-end justify-between gap-4 pt-6 border-t border-line'>
        <div className='flex flex-col'>
          <span className='font-display text-headline-md text-ink'>Total</span>
          <span className='text-label-md uppercase text-outline'>Before shipping and taxes</span>
        </div>
        <span className='font-display text-headline-lg text-ink'>{formatPrice(subtotal)}</span>
      </div>
    </>
  )
}

export default OrderTotals
