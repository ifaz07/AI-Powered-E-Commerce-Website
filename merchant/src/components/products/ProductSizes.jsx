import { MdAdd } from 'react-icons/md'
import { LIMITS, PRODUCT_CARD } from '../../config/productsContent.js'
import { formatCount } from '../../utils/format.js'
import { sizeTotal, sizesOf } from '../../utils/batch.js'
import Button from '../Button.jsx'
import TextInput from '../TextInput.jsx'
import SizeRows from './SizeRows.jsx'

// A product's sizes and stock. By default it uses the shared sizes and only asks for the stock of each. With "own sizes" on,
// it has its own list of names, measurements and stock.
function ProductSizes({ product, sharedRows, problems, actions }) {
  const { id, ownSizes, ownRows, stock } = product
  const named = sharedRows.filter((row) => row.label.trim())
  const total = sizeTotal(sizesOf(product, sharedRows))
  const text = PRODUCT_CARD.sizes

  return (
    <div className='flex flex-col gap-4'>
      <h4 className='font-display text-xl text-ink'>{text.title}</h4>

      <label className='flex items-center gap-3 text-sm text-ink cursor-pointer'>
        <input type='checkbox' checked={ownSizes} onChange={() => actions.toggleOwnSizes(id)} className='w-4 h-4 accent-accent cursor-pointer' />
        {text.ownLabel}
      </label>

      {ownSizes ? (
        <>
          <SizeRows
            rows={ownRows}
            problems={problems?.rows}
            withStock
            onChange={(rowId, key, value) => actions.updateOwnRow(id, rowId, key, value)}
            onRemove={(rowId) => actions.removeOwnRow(id, rowId)}
          />
          <div>
            <Button variant='secondary' icon={MdAdd} disabled={ownRows.length >= LIMITS.maxSizes} onClick={() => actions.addOwnRow(id)}>
              {text.addOwn}
            </Button>
          </div>
          {problems?.general && (
            <p role='alert' className='text-sm text-danger'>
              {problems.general}
            </p>
          )}
        </>
      ) : named.length === 0 ? (
        <p className='text-sm text-muted'>{text.noShared}</p>
      ) : (
        <>
          <p className='text-sm text-muted'>{text.sharedHint}</p>
          <div className='grid grid-cols-2 sm:grid-cols-3 gap-3'>
            {named.map((row) => (
              <TextInput
                key={row.id}
                label={text.stockOf(row.label.trim())}
                inputMode='numeric'
                placeholder='0'
                title={row.measurement}
                error={problems?.rows[row.id]?.stock}
                value={stock[row.id] ?? ''}
                onChange={(e) => actions.setStock(id, row.id, e.target.value)}
              />
            ))}
          </div>
        </>
      )}

      <p className='flex items-center justify-between gap-3 pt-4 border-t border-line text-sm text-muted'>
        <span>{text.total}</span>
        <strong className='font-display text-2xl text-ink'>{formatCount(total)}</strong>
      </p>
    </div>
  )
}

export default ProductSizes
