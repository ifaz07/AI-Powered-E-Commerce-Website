import { useState } from 'react'

// State for a form that is checked in the browser. submit(validate, doneMessage) returns a handler: validate(form)
// gives { fieldName: 'message' }, and an empty object means valid. The backend is not connected for these forms yet.
export function useFormState(initial) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  // value can be a function of the current value, so two quick changes to one field never overwrite each other.
  const setValue = (name, value) => {
    setForm((current) => ({ ...current, [name]: typeof value === 'function' ? value(current[name]) : value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  const field = (name) => ({ name, value: form[name], error: errors[name], onChange: (e) => setValue(name, e.target.value) })

  const submit = (validate, doneMessage) => (e) => {
    e?.preventDefault()
    const found = validate(form)
    setErrors(found)
    setMessage(Object.keys(found).length === 0 ? doneMessage : '')
  }

  return { form, errors, message, field, setValue, submit }
}
