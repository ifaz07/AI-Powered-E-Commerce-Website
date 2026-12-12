import { formatPrice } from '../../config/currency.js'
import { categoryLabel } from '../../config/productsContent.js'
import { TOP_PIECES } from '../../config/overviewContent.js'
import { formatCount } from '../../utils/format.js'
import DataTable from '../DataTable.jsx'
import Panel from '../Panel.jsx'
import Thumb from '../Thumb.jsx'

const columns = [
  {
    key: 'piece',
    label: TOP_PIECES.columns.piece,
    render: ({ name, image, price, category }) => (
      <div className='flex items-center gap-3.5'>
        <Thumb src={image} />
        <div className='min-w-0'>
          <div className='font-display text-lg text-ink truncate'>{name}</div>
          {price !== undefined && (
            <div className='text-xs text-outline'>
              {formatPrice(price)} • {categoryLabel(category)}
            </div>
          )}
        </div>
      </div>
    ),
  },
  { key: 'sold', label: TOP_PIECES.columns.sold, align: 'right', render: ({ units }) => <span className='font-medium text-ink'>{formatCount(units)}</span> },
  { key: 'revenue', label: TOP_PIECES.columns.revenue, align: 'right', render: ({ revenue }) => <span className='font-display text-lg text-ink'>{formatPrice(revenue)}</span> },
]

function TopPieces({ pieces }) {
  return (
    <Panel title={TOP_PIECES.title} text={TOP_PIECES.text} className='flex-1'>
      <DataTable columns={columns} rows={pieces} rowKey={(piece) => piece.key} empty={TOP_PIECES.empty} minWidth={480} />
    </Panel>
  )
}

export default TopPieces
