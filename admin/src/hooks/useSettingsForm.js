import { useState } from 'react'
import { NUMBER_KINDS, SETTINGS_MODULES, SETTINGS_PAGE } from '../config/settingsContent.js'

const sections = SETTINGS_MODULES.flatMap((module) => module.sections)
const numberFields = sections.flatMap((section) => (section.kind === 'fields' ? section.fields : []))

// Every setting starts empty (numbers, choices) or off (switches) because nothing has been saved yet.
const EMPTY_VALUES = Object.fromEntries(
  sections.flatMap((section) => {
    if (section.kind === 'fields') return section.fields.map(({ id }) => [id, ''])
    if (section.kind === 'select') return [[section.id, '']]
    return section.items.map(({ id }) => [id, false])
  }),
)

// Used while typing: digits and one decimal point, with the number of decimals the kind allows.
export const cleanNumber = (value, decimals) => {
  const [whole, ...rest] = value.replace(/,/g, '.').replace(/[^\d.]/g, '').split('.')
  return decimals > 0 && rest.length > 0 ? `${whole}.${rest.join('').slice(0, decimals)}` : whole
}

function validate(values) {
  const errors = {}
  numberFields.forEach(({ id, kind }) => {
    const { max, message } = NUMBER_KINDS[kind]
    if (values[id] !== '' && (Number.isNaN(Number(values[id])) || Number(values[id]) > max)) errors[id] = message
  })
  return errors
}

// Settings are checked in the browser and say honestly that nothing is saved until the settings service exists.
export function useSettingsForm() {
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  const setValue = (id, value) => {
    setValues((current) => ({ ...current, [id]: value }))
    setErrors((current) => ({ ...current, [id]: undefined }))
    setMessage('')
  }

  const discard = () => {
    setValues(EMPTY_VALUES)
    setErrors({})
    setMessage('')
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setMessage(Object.keys(found).length === 0 ? SETTINGS_PAGE.notConnected : '')
  }

  const dirtyCount = Object.keys(values).filter((id) => values[id] !== EMPTY_VALUES[id]).length
  const errorCount = Object.values(errors).filter(Boolean).length

  return { values, errors, message, dirtyCount, errorCount, setValue, discard, submit }
}
