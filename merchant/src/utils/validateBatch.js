import { CATEGORIES, LIMITS, PHOTO_RULES, SIZES_PANEL } from '../config/productsContent.js'

const stockProblem = (stock) => (stock === '' || Number(stock) > LIMITS.maxStock ? `Enter a stock from 0 to ${LIMITS.maxStock.toLocaleString('en-BD')}.` : '')

// Returns null when the rows are fine, otherwise { general?, rows: { [rowId]: { label?, measurement?, stock? } } }.
function validateRows(rows, { withStock }) {
  if (rows.length === 0) return { general: SIZES_PANEL.required, rows: {} }

  const found = {}
  const seen = new Set()
  rows.forEach(({ id, label, measurement, stock }) => {
    const problems = {}
    const name = label.trim().toLowerCase()
    if (!name) problems.label = 'Enter a size name.'
    else if (seen.has(name)) problems.label = 'Each size needs a different name.'
    seen.add(name)
    if (measurement.length > LIMITS.measurementMax) problems.measurement = `Keep the measurement under ${LIMITS.measurementMax} characters.`
    if (withStock && stockProblem(stock)) problems.stock = stockProblem(stock)
    if (Object.keys(problems).length > 0) found[id] = problems
  })

  return Object.keys(found).length > 0 ? { rows: found } : null
}

// A draft only needs a title. A product on the shared sizes only needs its stock for each of them.
function validateProduct(product, sharedRows, { draft }) {
  const errors = {}
  const title = product.title.trim()

  if (title.length < LIMITS.titleMin || title.length > LIMITS.titleMax) {
    errors.title = `Enter a title of ${LIMITS.titleMin} to ${LIMITS.titleMax} characters.`
  }
  if (draft) return errors

  if (!CATEGORIES.some(({ id }) => id === product.category)) errors.category = 'Choose a category.'

  const price = Number(product.price)
  if (!product.price || price < 1 || price > LIMITS.maxPrice) errors.price = `Enter a price from 1 to ${LIMITS.maxPrice.toLocaleString('en-BD')}.`

  if (product.photos.length < PHOTO_RULES.minPerProduct) errors.photo = true

  if (product.ownSizes) {
    const sizes = validateRows(product.ownRows, { withStock: true })
    if (sizes) errors.sizes = sizes
  } else {
    const rows = {}
    sharedRows
      .filter((row) => row.label.trim())
      .forEach(({ id }) => {
        const message = stockProblem(product.stock[id] ?? '')
        if (message) rows[id] = { stock: message }
      })
    if (Object.keys(rows).length > 0) errors.sizes = { rows }
  }

  return errors
}

// { shared?: sizes problems, products: { [productId]: problems } }. Format checks only: the server must check everything again.
export function validateBatch({ products, sharedRows }, { draft }) {
  const found = { products: {} }

  products.forEach((product) => {
    const errors = validateProduct(product, sharedRows, { draft })
    if (Object.keys(errors).length > 0) found.products[product.id] = errors
  })

  if (!draft && products.some((product) => !product.ownSizes)) {
    const shared = validateRows(sharedRows, { withStock: false })
    if (shared) found.shared = shared
  }

  return found
}

export const isClean = (found) => !found.shared && Object.keys(found.products).length === 0
