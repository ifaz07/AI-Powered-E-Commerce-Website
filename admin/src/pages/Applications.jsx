import { useMemo } from 'react'
import { MdOutlineInventory2, MdOutlineScience, MdOutlineTimelapse, MdOutlineVerified, MdSort } from 'react-icons/md'
import { useSearchParams } from 'react-router-dom'
import ApplicationCard from '../components/applications/ApplicationCard.jsx'
import ApplicationDossier from '../components/applications/ApplicationDossier.jsx'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ExportButton from '../components/ExportButton.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import { APPLICATION_KPIS, APPLICATION_STAGES, APPLICATION_TABS, APPLICATIONS_PAGE } from '../config/applicationsContent.js'
import { useApplications } from '../hooks/useApplications.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { formatCount, orDash } from '../utils/format.js'
import { applicationStats } from '../utils/stats.js'

const tabTests = Object.fromEntries(APPLICATION_TABS.map(({ id, test }) => [id, test]))

const match = (application, { tab }) => tabTests[tab](application)

const compare = (a, b, { order }) => (new Date(b.submittedAt) - new Date(a.submittedAt)) * (order === 'oldest' ? -1 : 1)

const exportColumns = [
  { label: 'Reference', value: (a) => a.reference },
  { label: 'Business', value: (a) => a.name },
  { label: 'Applicant', value: (a) => a.applicant },
  { label: 'Craft', value: (a) => a.craft },
  { label: 'Location', value: (a) => a.hub },
  { label: 'Submitted', value: (a) => a.submittedAt },
  { label: 'Priority', value: (a) => a.priority },
  { label: 'Stage', value: (a) => APPLICATION_STAGES[a.stage].label },
]

function Applications() {
  const applications = useApplications()
  const [params, setParams] = useSearchParams()
  const stats = useMemo(() => applicationStats(applications), [applications])
  const counts = useMemo(() => countByTab(applications, APPLICATION_TABS), [applications])
  const { filters, setFilter, matching, visible, page, setPage, total, pageSize } = useListView(applications, {
    initial: { tab: 'all', order: 'newest' },
    match,
    compare,
    pageSize: 5,
  })

  const requested = params.get('application')
  const selected = applications.find((a) => a.id === requested) ?? matching[0]

  const cards = [
    { label: APPLICATION_KPIS.pending, value: formatCount(stats.pending), unit: 'Applications', icon: MdOutlineInventory2, tone: 'terracotta', badge: stats.urgent > 0 ? `${stats.urgent} urgent` : undefined },
    { label: APPLICATION_KPIS.triage, value: orDash(stats.averageTriageDays), unit: stats.averageTriageDays === null ? undefined : 'Business days', icon: MdOutlineTimelapse },
    { label: APPLICATION_KPIS.approval, value: orDash(stats.approvalRate, (rate) => `${rate}%`), icon: MdOutlineVerified, tone: 'tertiary' },
    { label: APPLICATION_KPIS.audits, value: formatCount(stats.audits), unit: 'Parcels', icon: MdOutlineScience },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading eyebrow={APPLICATIONS_PAGE.eyebrow} title={APPLICATIONS_PAGE.title} text={APPLICATIONS_PAGE.text} actions={<ExportButton label={APPLICATIONS_PAGE.export} filename='applications.csv' columns={exportColumns} rows={matching} />} />

      <StatGrid cards={cards} />

      <div className='flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start'>
        <Panel className='lg:col-span-7 min-w-0'>
          <div className='flex flex-wrap items-center justify-between gap-3'>
            <Segmented
              variant='tabs'
              label='Application queue'
              value={filters.tab}
              onChange={(tab) => setFilter('tab', tab)}
              options={APPLICATION_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
            />
            <Button variant='secondary' icon={MdSort} onClick={() => setFilter('order', filters.order === 'newest' ? 'oldest' : 'newest')}>
              {filters.order === 'newest' ? APPLICATIONS_PAGE.newest : APPLICATIONS_PAGE.oldest}
            </Button>
          </div>

          {visible.length === 0 ? (
            <EmptyState {...(applications.length === 0 ? APPLICATIONS_PAGE.empty : APPLICATIONS_PAGE.noMatch)} />
          ) : (
            <ul className='flex flex-col gap-4'>
              {visible.map((application) => (
                <ApplicationCard key={application.id} application={application} selected={application.id === selected?.id} onSelect={() => setParams({ application: application.id }, { replace: true })} />
              ))}
            </ul>
          )}

          <Pagination page={page} total={total} pageSize={pageSize} noun='applications' onPage={setPage} />
        </Panel>

        <ApplicationDossier className='lg:col-span-5 lg:sticky lg:top-40' application={selected} />
      </div>
    </div>
  )
}

export default Applications
