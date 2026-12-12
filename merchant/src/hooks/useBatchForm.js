import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ACTIONS, BATCH, INTAKE_PANEL, LIMITS, PHOTO_RULES, PRODUCT_CARD } from '../config/productsContent.js'
import { checkPhoto } from '../utils/photos.js'
import { isClean, validateBatch } from '../utils/validateBatch.js'

let nextId = 0
const uid = (prefix) => `${prefix}-${++nextId}`

// Digits only, so a price or a stock can never hold letters or commas.
const digits = (value, length) => value.replace(/\D/g, '').slice(0, length)
const PRICE_DIGITS = String(LIMITS.maxPrice).length
const STOCK_DIGITS = String(LIMITS.maxStock).length

const EMPTY_BATCH = { products: [], sharedRows: [], activeId: null }

const newRow = (label = '') => ({ id: uid('size'), label, measurement: '', stock: '' })
const newProduct = (photo) => ({ id: uid('product'), title: '', category: '', price: '', fabric: '', story: '', photos: [photo], ownSizes: false, ownRows: [], stock: {} })

const patch = (list, id, edit) => list.map((item) => (item.id === id ? { ...item, ...edit(item) } : item))
const hasLabel = (rows, label) => rows.some((row) => row.label.trim().toLowerCase() === label.toLowerCase())

const holdPhoto = (urls, file) => {
  const url = URL.createObjectURL(file)
  urls.add(url)
  return { id: uid('photo'), name: file.name, url }
}

const releasePhotos = (urls, photos) =>
  photos.forEach(({ url }) => {
    URL.revokeObjectURL(url)
    urls.delete(url)
  })

const checkAll = (files) => Promise.all(files.map(async (file) => ({ file, problem: await checkPhoto(file) })))

// Everything the product studio needs for one batch of up to 5 products: the products, the sizes they share, the photos
// and the two ways to submit. The latest batch lives in a ref so two quick changes can never overwrite each other, and the
// state is a copy for drawing. Photos are local previews (nothing is uploaded yet); each preview address is released when its photo goes.
export function useBatchForm() {
  const store = useRef(EMPTY_BATCH)
  const urls = useRef(new Set())
  const [batch, setBatch] = useState(EMPTY_BATCH)
  const [notices, setNotices] = useState({})
  const [attempted, setAttempted] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const held = urls.current
    return () => held.forEach((url) => URL.revokeObjectURL(url))
  }, [])

  const change = useCallback((next) => {
    store.current = next(store.current)
    setBatch(store.current)
  }, [])

  const changeProduct = useCallback((id, edit) => change((state) => ({ ...state, products: patch(state.products, id, edit) })), [change])

  const setNotice = useCallback((scope, messages) => setNotices((current) => ({ ...current, [scope]: messages })), [])

  const addProducts = useCallback(
    async (fileList) => {
      const files = [...fileList]
      if (files.length === 0) return
      const room = BATCH.maxProducts - store.current.products.length
      if (room <= 0) {
        setNotice('batch', [INTAKE_PANEL.full])
        return
      }

      const messages = files.length > room ? [INTAKE_PANEL.skipped(files.length - room)] : []
      const checked = await checkAll(files.slice(0, room))
      checked.filter(({ problem }) => problem).forEach(({ file, problem }) => messages.push(`${file.name}: ${problem}`))

      const good = checked.filter(({ problem }) => !problem)
      const take = good.slice(0, BATCH.maxProducts - store.current.products.length)
      if (take.length < good.length) messages.push(INTAKE_PANEL.full)
      if (take.length > 0) {
        change((state) => {
          const added = take.map(({ file }) => newProduct(holdPhoto(urls.current, file)))
          return { ...state, products: [...state.products, ...added], activeId: state.activeId ?? added[0].id }
        })
      }
      setNotice('batch', messages)
    },
    [change, setNotice],
  )

  const addPhotos = useCallback(
    async (productId, fileList) => {
      const files = [...fileList]
      const room = (product) => PHOTO_RULES.maxPerProduct - (product?.photos.length ?? 0)
      const find = () => store.current.products.find((product) => product.id === productId)
      if (files.length === 0 || !find()) return
      if (room(find()) <= 0) {
        setNotice(productId, [PRODUCT_CARD.photoFull])
        return
      }

      const messages = files.length > room(find()) ? [PRODUCT_CARD.photoSkipped(files.length - room(find()))] : []
      const checked = await checkAll(files.slice(0, room(find())))
      checked.filter(({ problem }) => problem).forEach(({ file, problem }) => messages.push(`${file.name}: ${problem}`))

      const good = checked.filter(({ problem }) => !problem)
      const take = find() ? good.slice(0, room(find())) : []
      if (take.length < good.length) messages.push(PRODUCT_CARD.photoFull)
      if (take.length > 0) changeProduct(productId, (product) => ({ photos: [...product.photos, ...take.map(({ file }) => holdPhoto(urls.current, file))] }))
      setNotice(productId, messages)
    },
    [changeProduct, setNotice],
  )

  const removePhoto = useCallback(
    (productId, photoId) => {
      const product = store.current.products.find(({ id }) => id === productId)
      releasePhotos(urls.current, product?.photos.filter(({ id }) => id === photoId) ?? [])
      changeProduct(productId, ({ photos }) => ({ photos: photos.filter(({ id }) => id !== photoId) }))
      setNotice(productId, [])
    },
    [changeProduct, setNotice],
  )

  const makeCover = useCallback(
    (productId, photoId) =>
      changeProduct(productId, ({ photos }) => ({ photos: [...photos.filter(({ id }) => id === photoId), ...photos.filter(({ id }) => id !== photoId)] })),
    [changeProduct],
  )

  const removeProduct = useCallback(
    (productId) => {
      const gone = store.current.products.find(({ id }) => id === productId)
      releasePhotos(urls.current, gone?.photos ?? [])
      change((state) => {
        const products = state.products.filter(({ id }) => id !== productId)
        return { ...state, products, activeId: state.activeId === productId ? (products[0]?.id ?? null) : state.activeId }
      })
    },
    [change],
  )

  const toggleOwnSizes = useCallback(
    (productId) =>
      change((state) => ({
        ...state,
        products: patch(state.products, productId, (product) => {
          if (product.ownSizes) return { ownSizes: false }
          const copied = state.sharedRows
            .filter((row) => row.label.trim())
            .map((row) => ({ id: uid('size'), label: row.label, measurement: row.measurement, stock: product.stock[row.id] ?? '' }))
          return { ownSizes: true, ownRows: product.ownRows.length > 0 ? product.ownRows : copied }
        }),
      })),
    [change],
  )

  const mapRows = (rows, rowId, key, value) =>
    rows.map((row) => (row.id === rowId ? { ...row, [key]: key === 'stock' ? digits(value, STOCK_DIGITS) : value } : row))

  const product = {
    setActive: (id) => change((state) => (state.activeId === id ? state : { ...state, activeId: id })),
    setField: (id, name, value) => changeProduct(id, () => ({ [name]: value })),
    setPrice: (id, value) => changeProduct(id, () => ({ price: digits(value, PRICE_DIGITS) })),
    setStock: (id, rowId, value) => changeProduct(id, ({ stock }) => ({ stock: { ...stock, [rowId]: digits(value, STOCK_DIGITS) } })),
    addOwnRow: (id) => changeProduct(id, ({ ownRows }) => (ownRows.length >= LIMITS.maxSizes ? {} : { ownRows: [...ownRows, newRow()] })),
    updateOwnRow: (id, rowId, key, value) => changeProduct(id, ({ ownRows }) => ({ ownRows: mapRows(ownRows, rowId, key, value) })),
    removeOwnRow: (id, rowId) => changeProduct(id, ({ ownRows }) => ({ ownRows: ownRows.filter((row) => row.id !== rowId) })),
    remove: removeProduct,
    toggleOwnSizes,
    addPhotos,
    removePhoto,
    makeCover,
  }

  const shared = {
    rows: batch.sharedRows,
    isFull: batch.sharedRows.length >= LIMITS.maxSizes,
    has: (label) => hasLabel(batch.sharedRows, label),
    add: (label = '') => change((state) => (state.sharedRows.length >= LIMITS.maxSizes ? state : { ...state, sharedRows: [...state.sharedRows, newRow(label)] })),
    update: (rowId, key, value) => change((state) => ({ ...state, sharedRows: mapRows(state.sharedRows, rowId, key, value) })),
    remove: (rowId) => change((state) => ({ ...state, sharedRows: state.sharedRows.filter((row) => row.id !== rowId) })),
  }

  const errors = useMemo(() => (attempted ? validateBatch(batch, { draft: attempted === 'draft' }) : null), [batch, attempted])

  const submit = useCallback((mode) => {
    if (store.current.products.length === 0) return
    const found = validateBatch(store.current, { draft: mode === 'draft' })
    // Only one product is on screen at a time, so jump to the first one that needs fixing.
    const firstProblem = store.current.products.find(({ id }) => found.products[id])
    if (firstProblem) change((state) => ({ ...state, activeId: firstProblem.id }))
    setAttempted(mode)
    setMessage(isClean(found) ? ACTIONS.notSaved : '')
  }, [change])

  const saveDraft = useCallback(
    (e) => {
      e?.preventDefault()
      submit('draft')
    },
    [submit],
  )

  const publish = useCallback(
    (e) => {
      e?.preventDefault()
      submit('publish')
    },
    [submit],
  )

  return {
    products: batch.products,
    activeId: batch.activeId,
    errors,
    notices,
    message,
    intake: { add: addProducts, isFull: batch.products.length >= BATCH.maxProducts },
    shared,
    product,
    saveDraft,
    publish,
  }
}
