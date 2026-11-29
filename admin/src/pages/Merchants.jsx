import { useMemo } from 'react'
import { MdAdd, MdGroups, MdInventory2, MdPayments, MdStorefront, MdToggleOff } from 'react-icons/md'
import Button from '../components/Button.jsx'
import DataTable from '../components/DataTable.jsx'
import ExportButton from '../components/ExportButton.jsx'
import { directoryColumns } from '../components/merchants/merchantColumns.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import SearchInput from '../components/SearchInput.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import TextInput from '../components/TextInput.jsx'
import { NOT_AVAILABLE } from '../config/adminContent.js'
import { formatPrice } from '../config/currency.js'
import { MERCHANT_KPIS, MERCHANT_SORTS, MERCHANT_TABS, MERCHANTS_PAGE } from '../config/merchantsContent.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { useMerchants } from '../hooks/useMerchants.js'
import { formatCount } from '../utils/format.js'
import { merchantStats } from '../utils/stats.js'

const tabTests = Object.fromEntries(MERCHANT_TABS.map(({ id, test }) => [id, test]))

const match = (merchant, { tab, guild, hub, search }) => {
  const needle = search.trim().toLowerCase()
  return (
    tabTests[tab](merchant) &&
    (!guild || merchant.category === guild) &&
    (!hub || merchant.hub === hub) &&
    (!needle || [merchant.name, merchant.code, merchant.artisan, merchant.hub].some((value) => value?.toLowerCase().includes(needle)))
  )
}

const compare = (a, b, { sort }) => {
  if (sort === 'skus') return b.skus - a.skus
  if (sort === 'name') return a.name.localeCompare(b.name)
  if (sort === 'recent') return new Date(b.addedAt) - new Date(a.addedAt)
  return b.revenue - a.revenue
}

const unique = (list, pick) => [...new Set(list.map(pick).filter(Boolean))].sort()

function Merchants() {
  const merchants = useMerchants()
  const stats = useMemo(() => merchantStats(merchants), [merchants])
  const guilds = useMemo(() => unique(merchants, (m) => m.category), [merchants])
  const hubs = useMemo(() => unique(merchants, (m) => m.hub), [merchants])
  const counts = useMemo(() => countByTab(merchants, MERCHANT_TABS), [merchants])
  const { filters, setFilter, matching, visible, page, setPage, total, pageSize } = useListView(merchants, {
    initial: { tab: 'all', guild: '', hub: '', sort: 'revenue', search: '' },
    match,
    compare,
  })

  const cards = [
    { label: MERCHANT_KPIS.active, value: formatCount(stats.approved), icon: MdStorefront, note: `${stats.live} live storefronts • ${stats.inCuration} in curation` },
    { label: MERCHANT_KPIS.masters, value: formatCount(stats.masters), unit: 'Masters', icon: MdGroups, tone: 'tertiary' },
    { label: MERCHANT_KPIS.revenue, value: formatPrice(stats.revenue), icon: MdPayments },
    { label: MERCHANT_KPIS.catalogue, value: formatCount(stats.averageSkus), unit: 'Pieces / hub', icon: MdInventory2, tone: 'terracotta', note: `${formatCount(stats.totalSkus)} total SKUs` },
  ]

  const exportColumns = [
    { label: 'Merchant', value: (m) => m.name },
    { label: 'ID', value: (m) => m.code },
    { label: 'Craft guild', value: (m) => m.category },
    { label: 'Regional hub', value: (m) => m.hub },
    { label: 'Master artisan', value: (m) => m.artisan },
    { label: 'SKUs', value: (m) => m.skus },
    { label: '30-day revenue (BDT)', value: (m) => m.revenue },
    { label: 'Storefront live', value: (m) => (m.live ? 'Yes' : 'No') },
    { label: 'Status', value: (m) => m.status },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading
        eyebrow={MERCHANTS_PAGE.eyebrow}
        title={MERCHANTS_PAGE.title}
        accent={MERCHANTS_PAGE.accent}
        text={MERCHANTS_PAGE.text}
        actions={
          <>
            <TextInput as='select' inline aria-label='Craft guild' value={filters.guild} onChange={(e) => setFilter('guild', e.target.value)}>
              <option value=''>{MERCHANTS_PAGE.guildAll}</option>
              {guilds.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </TextInput>
            <TextInput as='select' inline aria-label='Region' value={filters.hub} onChange={(e) => setFilter('hub', e.target.value)}>
              <option value=''>{MERCHANTS_PAGE.hubAll}</option>
              {hubs.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </TextInput>
            <TextInput as='select' inline aria-label='Sort' value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)}>
              {MERCHANT_SORTS.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </TextInput>
            <Button icon={MdAdd} disabled title={NOT_AVAILABLE}>
              {MERCHANTS_PAGE.add}
            </Button>
          </>
        }
      />

      <StatGrid cards={cards} />

      <Panel className='flex-1'>
        <div className='flex flex-col xl:flex-row xl:items-center justify-between gap-4'>
          <Segmented
            variant='tabs'
            label='Merchant status'
            value={filters.tab}
            onChange={(tab) => setFilter('tab', tab)}
            options={MERCHANT_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
          />
          <div className='flex flex-wrap items-center gap-2.5'>
            <SearchInput label='Filter merchants' placeholder={MERCHANTS_PAGE.filterPlaceholder} value={filters.search} onChange={(e) => setFilter('search', e.target.value)} className='w-full sm:w-64' />
            <ExportButton label={MERCHANTS_PAGE.export} filename='merchants.csv' columns={exportColumns} rows={matching} />
            <Button variant='secondary' icon={MdToggleOff} disabled title={NOT_AVAILABLE}>
              {MERCHANTS_PAGE.bulk}
            </Button>
          </div>
        </div>

        <DataTable
          columns={directoryColumns}
          rows={visible}
          rowKey={(m) => m.id}
          minWidth={1100}
          empty={merchants.length === 0 ? MERCHANTS_PAGE.empty : MERCHANTS_PAGE.noMatch}
        />

        <Pagination page={page} total={total} pageSize={pageSize} noun={MERCHANTS_PAGE.noun} onPage={setPage} />
      </Panel>
    </div>
  )
}

export default Merchants
