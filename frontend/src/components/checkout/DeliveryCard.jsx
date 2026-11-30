import { MdOutlineLocalShipping } from 'react-icons/md'
import SectionCard from '../SectionCard.jsx'
import TextInput from '../TextInput.jsx'

function DeliveryCard({ field }) {
  return (
    <SectionCard eyebrow='Step 1' title='Delivery details' icon={MdOutlineLocalShipping} compact>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
        <TextInput label='Full name' autoComplete='name' maxLength={100} required {...field('name')} />
        <TextInput label='Mobile number' type='tel' placeholder='+880 1X XXXX XXXX' autoComplete='tel' maxLength={30} required {...field('phone')} />
        <div className='sm:col-span-2'>
          <TextInput label='Delivery address' autoComplete='street-address' maxLength={200} required {...field('address')} />
        </div>
        <TextInput label='City' autoComplete='address-level2' maxLength={60} required {...field('city')} />
      </div>
    </SectionCard>
  )
}

export default DeliveryCard
