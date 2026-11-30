import { MdOutlinePayments } from 'react-icons/md'
import { PAYMENT_METHODS } from '../../config/checkoutContent.js'
import SectionCard from '../SectionCard.jsx'

function PaymentCard({ selected, onSelect }) {
  return (
    <SectionCard eyebrow='Step 2' title='Payment method' icon={MdOutlinePayments} compact>
      <fieldset className='flex flex-col gap-3'>
        <legend className='sr-only'>Payment method</legend>
        {PAYMENT_METHODS.map(({ id, title, text }) => (
          <label key={id} className='cursor-pointer'>
            <input type='radio' name='payment' value={id} className='peer sr-only' checked={selected === id} onChange={() => onSelect(id)} />
            <span className='flex flex-col gap-1 p-4 rounded border border-line bg-surface transition-all duration-300 ease-out hover:border-accent peer-checked:border-accent peer-checked:bg-accent-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent'>
              <span className='font-display text-headline-sm text-ink'>{title}</span>
              <span className='text-body-sm text-muted'>{text}</span>
            </span>
          </label>
        ))}
      </fieldset>
    </SectionCard>
  )
}

export default PaymentCard
