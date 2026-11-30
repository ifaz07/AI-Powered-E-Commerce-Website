import CheckoutSummary from '../components/checkout/CheckoutSummary.jsx'
import DeliveryCard from '../components/checkout/DeliveryCard.jsx'
import PaymentCard from '../components/checkout/PaymentCard.jsx'
import Container from '../components/Container.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { collectionsPath } from '../config/categories.js'
import { CHECKOUT_EMPTY, CHECKOUT_HEADER } from '../config/checkoutContent.js'
import { useAuth } from '../hooks/useAuth.js'
import { useCart } from '../hooks/useCart.js'
import { useCheckoutForm } from '../hooks/useCheckoutForm.js'

const BREADCRUMB = [{ label: 'Home', to: '/' }, { label: 'Shopping bag', to: '/cart' }, { label: 'Checkout' }]

function Checkout() {
  const { user } = useAuth()
  const { items, itemCount, subtotal } = useCart()
  const { form, message, field, setValue, handleSubmit } = useCheckoutForm(user)

  return (
    <>
      <PageHeader breadcrumb={BREADCRUMB} title={CHECKOUT_HEADER.title} subtitle={CHECKOUT_HEADER.subtitle} />

      {items.length === 0 ? (
        <Container className='py-14 lg:py-20'>
          <EmptyState {...CHECKOUT_EMPTY} action={{ label: 'Browse collections', to: collectionsPath() }} />
        </Container>
      ) : (
        <Container as='form' onSubmit={handleSubmit} noValidate className='py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'>
          <div className='lg:col-span-7 flex flex-col gap-8'>
            <DeliveryCard field={field} />
            <PaymentCard selected={form.payment} onSelect={(id) => setValue('payment', id)} />
          </div>
          <aside className='lg:col-span-5 lg:sticky lg:top-28'>
            <CheckoutSummary items={items} itemCount={itemCount} subtotal={subtotal} message={message} />
          </aside>
        </Container>
      )}
    </>
  )
}

export default Checkout
