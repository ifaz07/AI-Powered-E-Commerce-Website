import { useMemo, useState } from 'react'
import { MdOutlineAccountBalanceWallet, MdOutlineCalendarMonth, MdOutlineGroups, MdOutlineRepeat, MdAdd } from 'react-icons/md'
import Button from '../components/Button.jsx'
import { patronColumns } from '../components/customers/patronColumns.jsx'
import PatronVault from '../components/customers/PatronVault.jsx'
import DataTable from '../components/DataTable.jsx'
import ExportButton from '../components/ExportButton.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import SearchInput from '../components/SearchInput.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import TextInput from '../components/TextInput.jsx'
import { NOT_AVAILABLE } from '../config/adminContent.js'
import { formatPrice } from '../config/currency.js'
import { CUSTOMER_KPIS, CUSTOMER_TABS, CUSTOMERS_PAGE, TIERS } from '../config/customersContent.js'
import { useCustomers } from '../hooks/useCustomers.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { formatCount, orDash } from '../utils/format.js'
import { customerStats } from '../utils/stats.js'

const tabTests = Object.fromEntries(CUSTOMER_TABS.map(({ id, test }) => [id, test]))

const match = (customer, { tab, tier, hub, search }) => {
  const needle = search.trim().toLowerCase()
  return (
    tabTests[tab](customer) &&
    (!tier || customer.tier === tier) &&
    (!hub || customer.hub === hub) &&
    (!needle || [customer.name, customer.email, customer.phone].some((value) => value?.toLowerCase().includes(needle)))
  )
}

const compare = (a, b) => b.ltv - a.ltv

const exportColumns = [
  { label: 'Name', value: (c) => c.name },
  { label: 'Email', value: (c) => c.email },
  { label: 'Phone', value: (c) => c.phone },
  { label: 'Hub', value: (c) => c.hub },
  { label: 'Tier', value: (c) => TIERS[c.tier].label },
  { label: 'Lifetime value (BDT)', value: (c) => c.ltv },
  { label: 'Orders', value: (c) => c.orders },
  { label: 'Registered', value: (c) => c.createdAt },
]

function Customers() {
  const customers = useCustomers()
  const [selectedId, setSelectedId] = useState(null)
  const stats = useMemo(() => customerStats(customers), [customers])
  const hubs = useMemo(() => [...new Set(customers.map((c) => c.hub).filter(Boolean))].sort(), [customers])
  const counts = useMemo(() => countByTab(customers, CUSTOMER_TABS), [customers])
  const { filters, setFilter, matching, visible, page, setPage, total, pageSize } = useListView(customers, {
    initial: { tab: 'all', tier: '', hub: '', search: '' },
    match,
    compare,
  })

  const selected = customers.find((c) => c.id === selectedId) ?? matching[0]

  const cards = [
    { label: CUSTOMER_KPIS.total, value: formatCount(stats.total), unit: 'Members', icon: MdOutlineGroups, note: `+${stats.newThisMonth} registered this month` },
    { label: CUSTOMER_KPIS.ltv, value: orDash(stats.averageLtv, formatPrice), icon: MdOutlineAccountBalanceWallet, tone: 'tertiary' },
    { label: CUSTOMER_KPIS.repeat, value: orDash(stats.repeatRate, (rate) => `${rate}%`), icon: MdOutlineRepeat, tone: 'terracotta' },
    { label: CUSTOMER_KPIS.bookings, value: formatCount(stats.bookings), unit: 'Bookings', icon: MdOutlineCalendarMonth, note: 'Scheduled this week' },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading
        eyebrow={CUSTOMERS_PAGE.eyebrow}
        title={CUSTOMERS_PAGE.title}
        text={CUSTOMERS_PAGE.text}
        actions={
          <>
            <ExportButton label={CUSTOMERS_PAGE.export} filename='patrons.csv' columns={exportColumns} rows={matching} />
            <Button icon={MdAdd} disabled title={NOT_AVAILABLE}>
              {CUSTOMERS_PAGE.invite}
            </Button>
          </>
        }
      />

      <StatGrid cards={cards} />

      <Panel>
        <div className='grid grid-cols-1 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-3'>
          <SearchInput label='Search patrons' placeholder={CUSTOMERS_PAGE.search} value={filters.search} onChange={(e) => setFilter('search', e.target.value)} />
          <TextInput as='select' aria-label='Patronage tier' value={filters.tier} onChange={(e) => setFilter('tier', e.target.value)}>
            <option value=''>{CUSTOMERS_PAGE.allTiers}</option>
            {Object.entries(TIERS).map(([id, { label }]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </TextInput>
          <TextInput as='select' aria-label='Hub location' value={filters.hub} onChange={(e) => setFilter('hub', e.target.value)}>
            <option value=''>{CUSTOMERS_PAGE.allHubs}</option>
            {hubs.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </TextInput>
        </div>
        <Segmented
          variant='tabs'
          label='Patron group'
          value={filters.tab}
          onChange={(tab) => setFilter('tab', tab)}
          options={CUSTOMER_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
        />
      </Panel>

      <div className='flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start'>
        <Panel className='lg:col-span-8 min-w-0'>
          <DataTable
            columns={patronColumns}
            rows={visible}
            rowKey={(c) => c.id}
            minWidth={820}
            selectedId={selected?.id}
            onSelect={setSelectedId}
            empty={customers.length === 0 ? CUSTOMERS_PAGE.empty : CUSTOMERS_PAGE.noMatch}
          />
          <Pagination page={page} total={total} pageSize={pageSize} noun={CUSTOMERS_PAGE.noun} onPage={setPage} />
        </Panel>

        <PatronVault className='lg:col-span-4 lg:sticky lg:top-40' customer={selected} />
      </div>
    </div>
  )
}

export default Customers
