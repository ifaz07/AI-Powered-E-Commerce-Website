import { PRODUCT_CARD } from '../../config/productsContent.js'
import Thumb from '../Thumb.jsx'

// One tab per product in the batch, with its cover and title. A dot marks a product that still has something to fix.
function ProductTabs({ products, activeId, problems, onSelect }) {
  return (
    <div role='tablist' aria-label='Products in this batch' className='flex items-stretch overflow-x-auto'>
      {products.map((product, index) => {
        const selected = product.id === activeId
        return (
          <button
            key={product.id}
            type='button'
            role='tab'
            aria-selected={selected}
            onClick={() => onSelect(product.id)}
            className={`relative shrink-0 flex items-center gap-2.5 px-3 py-3 text-left cursor-pointer transition-colors ${selected ? 'text-accent' : 'text-muted hover:text-ink'}`}
          >
            <Thumb src={product.photos[0]?.url} className='w-8 h-10' />
            <span className='flex flex-col leading-tight max-w-36'>
              <span className='text-xs font-semibold uppercase tracking-wider'>{PRODUCT_CARD.heading(index + 1)}</span>
              <span className='text-sm truncate'>{product.title.trim() || PRODUCT_CARD.untitled}</span>
            </span>
            {problems?.[product.id] && (
              <>
                <span className='w-2 h-2 rounded-full bg-terracotta' aria-hidden='true' />
                <span className='sr-only'>{PRODUCT_CARD.needsAttention}</span>
              </>
            )}
            {selected && <span className='absolute bottom-0 inset-x-0 h-0.5 bg-accent' />}
          </button>
        )
      })}
    </div>
  )
}

export default ProductTabs
