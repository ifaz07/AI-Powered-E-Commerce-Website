import { LOW_STOCK_LIMIT } from '../config/productsContent.js'
import { dateDaysAgo, daysSince, percentOf } from './format.js'

const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0)
const count = (list, test) => list.filter(test).length

// Every headline number is worked out from the lists on screen, never typed in.
export const totalStock = (product) => sum(product.sizes, (size) => size.stock)

export const isOutOfStock = (product) => product.status === 'live' && totalStock(product) === 0

export const isLowStock = (product) => product.status === 'live' && totalStock(product) > 0 && totalStock(product) <= LOW_STOCK_LIMIT

export const productStatus = (product) => (isOutOfStock(product) ? 'outOfStock' : isLowStock(product) ? 'lowStock' : product.status)

export const productStats = (products) => ({
  live: count(products, (p) => p.status === 'live'),
  draft: count(products, (p) => p.status === 'draft'),
  lowStock: count(products, isLowStock),
  outOfStock: count(products, isOutOfStock),
})

// Units and value count live pieces only, because those are the ones customers can buy.
export function stockStats(products) {
  const live = products.filter((p) => p.status === 'live')
  return {
    units: sum(live, totalStock),
    value: sum(live, (p) => totalStock(p) * p.price),
  }
}

export function orderStats(orders) {
  const open = orders.filter((o) => o.status !== 'delivered')
  const rated = orders.filter((o) => o.status === 'delivered' && o.onTime !== undefined)
  const unsettled = orders.filter((o) => (o.payoutDue ?? 0) > 0)
  return {
    open: open.length,
    awaitingPack: count(open, (o) => o.status === 'pending'),
    onTimeRate: percentOf(count(rated, (o) => o.onTime), rated.length),
    rated: rated.length,
    payoutDue: sum(unsettled, (o) => o.payoutDue),
    payoutOrders: unsettled.length,
  }
}

// Orders placed in the last "days" calendar days (today included).
export const ordersInWindow = (orders, days) => orders.filter((o) => daysSince(o.placedAt) < days)

// Sales in the period and how much they moved against the period before it (null when that one had no sales).
export function salesSummary(orders, days) {
  const current = sum(ordersInWindow(orders, days), (o) => o.total)
  const previous = sum(
    orders.filter((o) => {
      const age = daysSince(o.placedAt)
      return age >= days && age < days * 2
    }),
    (o) => o.total,
  )
  return { current, change: previous === 0 ? null : Math.round(((current - previous) / previous) * 1000) / 10 }
}

// One bar per bucket, oldest first. "date" is the newest day the bar covers.
export function salesSeries(orders, days, bucketDays) {
  const buckets = Math.ceil(days / bucketDays)
  const totals = new Array(buckets).fill(0)
  ordersInWindow(orders, days).forEach((o) => {
    totals[buckets - 1 - Math.floor(daysSince(o.placedAt) / bucketDays)] += o.total
  })
  return totals.map((total, index) => ({ total, date: dateDaysAgo((buckets - 1 - index) * bucketDays) }))
}

// The best sellers by revenue. Name, photo and price come from the catalog when the piece is still in it.
export function topPieces(orders, products, limit) {
  const catalog = new Map(products.map((p) => [p.id, p]))
  const grouped = new Map()

  orders.forEach((o) => {
    const key = o.productId ?? o.item
    const piece = grouped.get(key) ?? { key, name: o.item, image: o.image, units: 0, revenue: 0 }
    piece.units += o.quantity
    piece.revenue += o.total
    grouped.set(key, piece)
  })

  return [...grouped.values()]
    .map((piece) => {
      const listed = catalog.get(piece.key)
      return listed ? { ...piece, image: listed.images[0], price: listed.price, category: listed.category } : piece
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)
}
