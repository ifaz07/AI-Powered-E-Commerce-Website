import { useMemo } from 'react'
import { MERCHANT_STATUSES } from '../../config/adminContent.js'
import { DIRECTORY } from '../../config/overviewContent.js'
import { useListView } from '../../hooks/useListView.js'
import { formatCount } from '../../utils/format.js'
import DataTable from '../DataTable.jsx'
import Pagination from '../Pagination.jsx'
import Panel from '../Panel.jsx'
import Segmented from '../Segmented.jsx'
import TextInput from '../TextInput.jsx'
import { overviewColumns } from '../merchants/merchantColumns.jsx'

const TAB_STATUSES = ['approved', 'pending', 'suspended']

const match = (merchant, { status, category }) => (!status || merchant.status === status) && (!category || merchant.category === category)

// The compact merchant table on the Overview page. The tabs and the status dropdown change the same filter.
function MerchantDirectory({ merchants, stats, reviewingId, onReview, className }) {
  const { filters, setFilter, visible, page, setPage, total, pageSize } = useListView(merchants, { initial: { status: '', category: '' }, match })
  const categories = useMemo(() => [...new Set(merchants.map((m) => m.category).filter(Boolean))].sort(), [merchants])
  const columns = useMemo(() => overviewColumns(reviewingId, onReview), [reviewingId, onReview])

  const tabs = [
    { id: '', label: 'All', count: formatCount(stats.total) },
    ...TAB_STATUSES.map((id) => ({ id, label: MERCHANT_STATUSES[id].label, count: formatCount(stats[id]) })),
  ]

  const filterBoxes = (
    <div className='flex items-center gap-2.5 w-full sm:w-auto'>
      <TextInput as='select' aria-label='Category' inline value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
        <option value=''>{DIRECTORY.allCategories}</option>
        {categories.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </TextInput>
      <TextInput as='select' aria-label='Status' inline value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
        <option value=''>{DIRECTORY.allStatuses}</option>
        {Object.entries(MERCHANT_STATUSES).map(([id, { label }]) => (
          <option key={id} value={id}>
            {label}
          </option>
        ))}
      </TextInput>
    </div>
  )

  return (
    <Panel title={DIRECTORY.title} text={DIRECTORY.text} aside={filterBoxes} className={className}>
      <Segmented variant='tabs' label='Merchant status' options={tabs} value={filters.status} onChange={(status) => setFilter('status', status)} />
      <DataTable columns={columns} rows={visible} rowKey={(m) => m.id} minWidth={760} empty={DIRECTORY.empty} />
      <Pagination page={page} total={total} pageSize={pageSize} noun='merchants' onPage={setPage} />
    </Panel>
  )
}

export default MerchantDirectory
