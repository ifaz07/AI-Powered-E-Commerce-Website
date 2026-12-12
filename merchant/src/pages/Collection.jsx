import { useMemo } from 'react'
import { MdAdd } from 'react-icons/md'
import Button from '../components/Button.jsx'
import PieceCard from '../components/collection/PieceCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeading from '../components/PageHeading.jsx'
import Pagination from '../components/Pagination.jsx'
import Panel from '../components/Panel.jsx'
import SearchInput from '../components/SearchInput.jsx'
import Segmented from '../components/Segmented.jsx'
import StatGrid from '../components/StatCard.jsx'
import TextInput from '../components/TextInput.jsx'
import { COLLECTION_KPIS, COLLECTION_PAGE, COLLECTION_TABS } from '../config/collectionContent.js'
import { formatPrice } from '../config/currency.js'
import { CATEGORIES, categoryLabel } from '../config/productsContent.js'
import { countByTab, useListView } from '../hooks/useListView.js'
import { useProducts } from '../hooks/useProducts.js'
import { formatCount } from '../utils/format.js'
import { stockStats } from '../utils/stats.js'

const PAGE_SIZE = 8

const tabTests = Object.fromEntries(COLLECTION_TABS.map(({ id, test }) => [id, test]))

const match = (product, { tab, category, query }) =>
  tabTests[tab](product) && (!category || product.category === category) && (!query || `${product.name} ${categoryLabel(product.category)}`.toLowerCase().includes(query))

function Collection() {
  const products = useProducts()
  const stock = useMemo(() => stockStats(products), [products])
  const counts = useMemo(() => countByTab(products, COLLECTION_TABS), [products])
  const { filters, setFilter, visible, page, setPage, total, pageSize } = useListView(products, {
    initial: { tab: 'all', category: '', query: '' },
    match,
    pageSize: PAGE_SIZE,
  })

  const cards = [
    { ...COLLECTION_KPIS.units, value: formatCount(stock.units) },
    { ...COLLECTION_KPIS.value, value: formatPrice(stock.value) },
  ]

  return (
    <div className='flex-1 flex flex-col gap-8'>
      <PageHeading
        title={COLLECTION_PAGE.title}
        text={COLLECTION_PAGE.text}
        actions={
          <Button to='/products' icon={MdAdd}>
            {COLLECTION_PAGE.add}
          </Button>
        }
      />

      <StatGrid cards={cards} cols={2} />

      <Panel className='flex-1'>
        <div className='flex flex-col xl:flex-row xl:items-center justify-between gap-4'>
          <Segmented
            variant='tabs'
            label='Piece status'
            value={filters.tab}
            onChange={(tab) => setFilter('tab', tab)}
            options={COLLECTION_TABS.map(({ id, label }) => ({ id, label, count: formatCount(counts[id]) }))}
          />
          <div className='flex flex-col sm:flex-row gap-3'>
            <SearchInput
              label={COLLECTION_PAGE.searchLabel}
              placeholder={COLLECTION_PAGE.searchPlaceholder}
              onChange={(e) => setFilter('query', e.target.value.trim().toLowerCase())}
              className='sm:w-72'
            />
            <TextInput as='select' inline aria-label='Category' value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
              <option value=''>{COLLECTION_PAGE.allCategories}</option>
              {CATEGORIES.map(({ id, label }) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </TextInput>
          </div>
        </div>

        {visible.length === 0 ? (
          <EmptyState {...(products.length === 0 ? COLLECTION_PAGE.empty : COLLECTION_PAGE.noMatch)}>
            {products.length === 0 && (
              <Button to='/products' icon={MdAdd}>
                {COLLECTION_PAGE.empty.action}
              </Button>
            )}
          </EmptyState>
        ) : (
          <ul className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6'>
            {visible.map((product) => (
              <PieceCard key={product.id} product={product} />
            ))}
          </ul>
        )}

        <Pagination page={page} total={total} pageSize={pageSize} noun={COLLECTION_PAGE.noun} onPage={setPage} />
      </Panel>
    </div>
  )
}

export default Collection
