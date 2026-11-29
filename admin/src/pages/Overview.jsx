import { useMemo, useState } from 'react'
import { MdAdd } from 'react-icons/md'
import ApplicationDossier from '../components/applications/ApplicationDossier.jsx'
import Button from '../components/Button.jsx'
import MerchantDirectory from '../components/dashboard/MerchantDirectory.jsx'
import RecentOrders from '../components/dashboard/RecentOrders.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import { NOT_AVAILABLE, TIME_RANGES } from '../config/adminContent.js'
import { formatPrice } from '../config/currency.js'
import { KPI_CARDS, OVERVIEW_HEADER } from '../config/overviewContent.js'
import { useApplications } from '../hooks/useApplications.js'
import { useCustomers } from '../hooks/useCustomers.js'
import { useMerchants } from '../hooks/useMerchants.js'
import { useOrders } from '../hooks/useOrders.js'
import { formatCount } from '../utils/format.js'
import { applicationStats, merchantStats, orderStats, revenueInRange } from '../utils/stats.js'

const RECENT_COUNT = 4

function Overview() {
  const [range, setRange] = useState('week')
  const [reviewingId, setReviewingId] = useState(null)
  const merchants = useMerchants()
  const applications = useApplications()
  const orders = useOrders()
  const customers = useCustomers()

  const merchantTotals = useMemo(() => merchantStats(merchants), [merchants])
  const applicationTotals = useMemo(() => applicationStats(applications), [applications])
  const orderTotals = useMemo(() => orderStats(orders), [orders])
  const recent = useMemo(() => [...orders].sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt)).slice(0, RECENT_COUNT), [orders])

  const application = applications.find(({ id }) => id === reviewingId) ?? applications.find(({ stage }) => stage !== 'archived')

  const cards = [
    { ...KPI_CARDS.revenue, value: formatPrice(revenueInRange(orders, range)) },
    { ...KPI_CARDS.orders, value: formatCount(orderTotals.inFlight) },
    {
      ...KPI_CARDS.merchants,
      value: formatCount(merchantTotals.total),
      note: `${merchantTotals.approved} approved • ${merchantTotals.pending} pending • ${merchantTotals.suspended} suspended`,
    },
    { ...KPI_CARDS.customers, value: formatCount(customers.length) },
    { ...KPI_CARDS.applications, value: formatCount(applicationTotals.pending) },
  ]

  return (
    <div className='flex-1 flex flex-col gap-10'>
      <PageHeading
        title={OVERVIEW_HEADER.title}
        text={OVERVIEW_HEADER.text}
        actions={
          <>
            <Segmented label='Time range' options={TIME_RANGES} value={range} onChange={setRange} />
            <Button icon={MdAdd} disabled title={NOT_AVAILABLE}>
              {OVERVIEW_HEADER.invite}
            </Button>
          </>
        }
      />

      <StatGrid cards={cards} cols={5} />

      <div className='flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10'>
        <MerchantDirectory className='lg:col-span-8 min-w-0' merchants={merchants} stats={merchantTotals} reviewingId={application?.id} onReview={setReviewingId} />
        <ApplicationDossier className='lg:col-span-4' application={application} />
      </div>

      <RecentOrders className='flex-1' orders={recent} />
    </div>
  )
}

export default Overview
