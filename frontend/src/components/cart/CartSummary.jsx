import { MdArrowForward } from 'react-icons/md'
import ButtonLink from '../ButtonLink.jsx'
import OrderTotals from './OrderTotals.jsx'

function CartSummary({ itemCount, subtotal }) {
  return (
    <section className='flex flex-col gap-6 p-6 lg:p-8 bg-surface border border-line rounded-lg shadow-lg shadow-black/5'>
      <div className='flex flex-col gap-2'>
        <span className='text-label-md uppercase text-outline'>Checkout</span>
        <h2 className='font-display text-headline-lg text-ink'>Order summary</h2>
      </div>

      <OrderTotals itemCount={itemCount} subtotal={subtotal} />

      <ButtonLink to='/checkout' icon={MdArrowForward} className='w-full'>
        Proceed to checkout
      </ButtonLink>
    </section>
  )
}

export default CartSummary
