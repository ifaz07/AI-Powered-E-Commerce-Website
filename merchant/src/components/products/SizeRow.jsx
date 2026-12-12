import { MdOutlineClose } from 'react-icons/md'
import { sizeRowLayout } from '../../config/ui.js'
import { LIMITS, SIZES_PANEL } from '../../config/productsContent.js'
import TextInput from '../TextInput.jsx'

// One size: its name, what it measures and, when withStock is set, how many are in stock. Problems show once, under the row.
function SizeRow({ row, problems = {}, withStock, onChange, onRemove }) {
  const message = problems.label || problems.measurement || problems.stock
  const { grid, wide } = sizeRowLayout[withStock ? 'withStock' : 'noStock']

  return (
    <li className='flex flex-col gap-1'>
      <div className={grid}>
        <TextInput
          aria-label={SIZES_PANEL.columns.label}
          placeholder={SIZES_PANEL.labelPlaceholder}
          maxLength={LIMITS.sizeLabelMax}
          invalid={Boolean(problems.label)}
          value={row.label}
          onChange={(e) => onChange(row.id, 'label', e.target.value)}
        />
        <div className={`order-last sm:order-none ${wide}`}>
          <TextInput
            aria-label={SIZES_PANEL.columns.measurement}
            placeholder={SIZES_PANEL.measurementPlaceholder}
            maxLength={LIMITS.measurementMax}
            invalid={Boolean(problems.measurement)}
            value={row.measurement}
            onChange={(e) => onChange(row.id, 'measurement', e.target.value)}
          />
        </div>
        {withStock && (
          <TextInput
            aria-label={SIZES_PANEL.columns.stock}
            placeholder={SIZES_PANEL.stockPlaceholder}
            inputMode='numeric'
            invalid={Boolean(problems.stock)}
            value={row.stock}
            onChange={(e) => onChange(row.id, 'stock', e.target.value)}
          />
        )}
        <button
          type='button'
          onClick={() => onRemove(row.id)}
          aria-label={`${SIZES_PANEL.remove} ${row.label}`.trim()}
          className='h-11 w-10 flex items-center justify-center rounded-md text-muted hover:bg-hover hover:text-terracotta transition-colors cursor-pointer'
        >
          <MdOutlineClose className='text-[20px]' aria-hidden='true' />
        </button>
      </div>
      {message && (
        <p role='alert' className='text-sm text-danger'>
          {message}
        </p>
      )}
    </li>
  )
}

export default SizeRow
