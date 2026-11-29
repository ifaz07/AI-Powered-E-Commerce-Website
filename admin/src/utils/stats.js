import { daysSince, percentOf } from './format.js'

const sum = (list, pick) => list.reduce((total, item) => total + pick(item), 0)
const count = (list, test) => list.filter(test).length

// Every headline number is worked out from the lists on screen, never typed in.
export function merchantStats(merchants) {
  const totalSkus = sum(merchants, (m) => m.skus)
  return {
    total: merchants.length,
    approved: count(merchants, (m) => m.status === 'approved'),
    pending: count(merchants, (m) => m.status === 'pending'),
    suspended: count(merchants, (m) => m.status === 'suspended'),
    live: count(merchants, (m) => m.live),
    inCuration: count(merchants, (m) => m.status === 'pending' || m.status === 'info'),
    masters: new Set(merchants.map((m) => m.artisan).filter(Boolean)).size,
    revenue: sum(merchants, (m) => m.revenue),
    totalSkus,
    averageSkus: merchants.length === 0 ? 0 : Math.round(totalSkus / merchants.length),
  }
}

export function applicationStats(applications) {
  const open = applications.filter((a) => a.stage !== 'archived')
  const decided = applications.filter((a) => a.decision && a.decidedAt)
  const days = decided.map((a) => (new Date(a.decidedAt) - new Date(a.submittedAt)) / 86_400_000)
  return {
    pending: open.length,
    urgent: count(open, (a) => a.priority === 'urgent'),
    averageTriageDays: days.length === 0 ? null : Math.round((sum(days, (d) => d) / days.length) * 10) / 10,
    approvalRate: percentOf(count(decided, (a) => a.decision === 'approved'), decided.length),
    audits: count(open, (a) => a.stage === 'samples' || a.stage === 'lab'),
  }
}

export function orderStats(orders) {
  const inFlight = orders.filter((o) => o.status !== 'delivered')
  const delivered = orders.filter((o) => o.status === 'delivered' && o.onTime !== undefined)
  return {
    inFlight: inFlight.length,
    white: count(inFlight, (o) => o.channel === 'white-glove'),
    inspection: count(inFlight, (o) => o.channel === 'inspection'),
    loom: count(inFlight, (o) => o.channel === 'loom'),
    todayVolume: sum(orders.filter((o) => daysSince(o.placedAt) === 0), (o) => o.total),
    onTimeRate: percentOf(count(delivered, (o) => o.onTime), delivered.length),
    escrow: sum(orders, (o) => o.escrowHeld ?? 0),
    escrowItems: count(orders, (o) => (o.escrowHeld ?? 0) > 0),
  }
}

const sameMonth = (iso, now) => {
  const date = new Date(iso)
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
}

export function customerStats(customers) {
  const now = new Date()
  const weekAhead = now.getTime() + 7 * 86_400_000
  return {
    total: customers.length,
    averageLtv: customers.length === 0 ? null : Math.round(sum(customers, (c) => c.ltv) / customers.length),
    repeatRate: percentOf(count(customers, (c) => c.orders >= 2), customers.length),
    newThisMonth: count(customers, (c) => sameMonth(c.createdAt, now)),
    bookings: count(customers, (c) => c.appointmentAt && new Date(c.appointmentAt).getTime() >= now.getTime() && new Date(c.appointmentAt).getTime() <= weekAhead),
  }
}

export const inRange = (iso, range) => {
  if (range === 'today') return daysSince(iso) === 0
  if (range === 'week') return daysSince(iso) < 7
  if (range === 'month') return sameMonth(iso, new Date())
  return true
}

export const revenueInRange = (orders, range) => sum(orders.filter((o) => inRange(o.placedAt, range)), (o) => o.total)
