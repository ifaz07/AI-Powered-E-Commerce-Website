import { CHECKOUT_NOT_OPEN_MESSAGE, PAYMENT_METHODS } from '../config/checkoutContent.js'
import { isPhone } from '../config/validation.js'
import { useFormState } from './useFormState.js'

function validate(form) {
  const errors = {}

  if (form.name.trim().length < 2) errors.name = 'Enter the name of the person receiving the order.'
  if (!isPhone(form.phone)) errors.phone = 'Enter a valid phone number, 7 to 15 digits.'
  if (form.address.trim().length < 5) errors.address = 'Enter the full delivery address.'
  if (form.city.trim().length < 2) errors.city = 'Enter the city.'

  return errors
}

// The backend has no orders endpoint yet, so a valid form only says that nothing was placed.
export function useCheckoutForm(user) {
  return useFormState({
    initial: { name: user?.name ?? '', phone: '', address: '', city: '', payment: PAYMENT_METHODS[0].id },
    validate,
    doneMessage: CHECKOUT_NOT_OPEN_MESSAGE,
  })
}
