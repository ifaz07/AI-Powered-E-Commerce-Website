import { MdOutlineCheckroom } from 'react-icons/md'
import { formatPrice } from '../../config/currency.js'
import { categoryLabel, PREVIEW, PRODUCT_CARD } from '../../config/productsContent.js'
import { useAuth } from '../../hooks/useAuth.js'

// The product as customers will see it: cover photo, the other photos, price and every size with what it measures.
// It follows the product you are working on, and "sizes" are that product's real sizes (see utils/batch.js).
function StorefrontPreview({ product, number, sizes }) {
  const { user } = useAuth()
  const { photos } = product
  const price = Number(product.price)

  return (
    <section className='bg-inset border border-line rounded-lg p-6 flex flex-col gap-4'>
      <h2 className='flex items-center justify-between gap-3 text-xs font-medium uppercase tracking-widest text-muted'>
        <span>{PREVIEW.title}</span>
        <span className='text-accent'>{PRODUCT_CARD.heading(number)}</span>
      </h2>
      <article className='w-full max-w-64 mx-auto bg-surface rounded-lg overflow-hidden shadow-sm'>
        <div className='relative aspect-[3/4] bg-tonal flex items-center justify-center'>
          {photos[0] ? (
            <img src={photos[0].url} alt='' className='absolute inset-0 w-full h-full object-cover' />
          ) : (
            <MdOutlineCheckroom className='text-[56px] text-outline' aria-hidden='true' />
          )}
          {product.category && (
            <span className='absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-surface/90 text-xs uppercase tracking-wider text-ink'>{categoryLabel(product.category)}</span>
          )}
        </div>
        {photos.length > 1 && (
          <ul className='flex gap-1.5 px-5 pt-4'>
            {photos.slice(1).map((photo) => (
              <li key={photo.id} className='w-10 aspect-[3/4] rounded-sm overflow-hidden bg-tonal'>
                <img src={photo.url} alt='' className='w-full h-full object-cover' />
              </li>
            ))}
          </ul>
        )}
        <div className='p-5 flex flex-col gap-2'>
          <span className='text-xs uppercase tracking-wider text-accent truncate'>{user.name}</span>
          <h3 className='font-display text-xl text-ink leading-snug'>{product.title.trim() || PREVIEW.untitled}</h3>
          <span className='font-medium text-ink'>{price > 0 ? formatPrice(price) : '—'}</span>
          {sizes.length > 0 ? (
            <ul className='flex flex-col gap-1 pt-2 border-t border-line text-xs'>
              {sizes.map(({ id, label, measurement }) => (
                <li key={id} className='flex items-baseline justify-between gap-3'>
                  <span className='font-semibold text-ink'>{label.trim()}</span>
                  <span className='text-muted text-right'>{measurement.trim()}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className='pt-2 border-t border-line text-xs text-outline'>{PREVIEW.noSizes}</p>
          )}
        </div>
      </article>
    </section>
  )
}

export default StorefrontPreview
