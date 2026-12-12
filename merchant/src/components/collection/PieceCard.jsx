import { MdOutlineEdit, MdOutlineVisibility, MdOutlineVisibilityOff } from 'react-icons/md'
import { PIECE_CARD } from '../../config/collectionContent.js'
import { formatPrice } from '../../config/currency.js'
import { NOT_AVAILABLE } from '../../config/merchantContent.js'
import { categoryLabel, PRODUCT_STATUSES } from '../../config/productsContent.js'
import { formatCount } from '../../utils/format.js'
import { productStatus, totalStock } from '../../utils/stats.js'
import Badge from '../Badge.jsx'
import Thumb from '../Thumb.jsx'

const iconButtonClass = 'p-1.5 rounded-md text-muted opacity-60 cursor-not-allowed'

// One piece of the collection: cover photo, status, price, how many are in stock and the stock of every size.
function PieceCard({ product }) {
  const { name, category, price, images, sizes, status } = product
  const stock = totalStock(product)
  const { label, tone } = PRODUCT_STATUSES[productStatus(product)]
  const hidden = status === 'hidden'
  const VisibilityIcon = hidden ? MdOutlineVisibilityOff : MdOutlineVisibility

  return (
    <li className='flex flex-col bg-surface border border-line rounded-lg overflow-hidden shadow-xs'>
      <div className='relative'>
        <Thumb src={images[0]} className='w-full aspect-[3/4] rounded-none' />
        <span className='absolute top-3 left-3'>
          <Badge tone={tone}>{label}</Badge>
        </span>
      </div>

      <div className='flex-1 flex flex-col gap-3 p-4'>
        <div>
          <h3 className='font-display text-xl text-ink leading-snug'>{name}</h3>
          <p className='text-sm text-muted'>
            {categoryLabel(category)} • {formatPrice(price)}
          </p>
        </div>

        <p className={`text-sm font-semibold ${stock === 0 ? 'text-terracotta' : 'text-ink'}`}>{stock === 0 ? PIECE_CARD.outOfStock : `${formatCount(stock)} ${PIECE_CARD.inStock}`}</p>

        <ul className='flex flex-wrap gap-1.5'>
          {sizes.map(({ label: size, measurement, stock: left }) => (
            <li
              key={size}
              title={measurement ? `${size}: ${measurement}` : size}
              className={`px-2 py-0.5 rounded-sm text-xs font-medium ${left === 0 ? 'bg-terracotta-soft text-terracotta-ink' : 'bg-tonal text-muted'}`}
            >
              {size} {formatCount(left)}
            </li>
          ))}
        </ul>

        <div className='mt-auto flex items-center justify-end gap-1 pt-2 border-t border-line'>
          <button type='button' disabled title={NOT_AVAILABLE} aria-label={`${PIECE_CARD.edit} ${name}`} className={iconButtonClass}>
            <MdOutlineEdit className='text-[18px]' aria-hidden='true' />
          </button>
          <button type='button' disabled title={NOT_AVAILABLE} aria-label={`${hidden ? PIECE_CARD.show : PIECE_CARD.hide} ${name}`} className={iconButtonClass}>
            <VisibilityIcon className='text-[18px]' aria-hidden='true' />
          </button>
        </div>
      </div>
    </li>
  )
}

export default PieceCard
