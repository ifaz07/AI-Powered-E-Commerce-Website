import { MdAdd, MdOutlineAddPhotoAlternate } from 'react-icons/md'
import { PHOTO_RULES, PRODUCT_CARD } from '../../config/productsContent.js'
import CoverTile from './CoverTile.jsx'
import PhotoPicker from './PhotoPicker.jsx'
import ThumbTile from './ThumbTile.jsx'

// One product's photos: a cover of fixed size, then small thumbnails and a tile to add more until it has 5.
// "missing" is true after a publish was tried without a photo.
function ProductPhotos({ product, notices = [], missing, actions }) {
  const { id, photos } = product
  const [cover, ...others] = photos
  const add = (files) => actions.addPhotos(id, files)
  const messages = [...notices, ...(missing && !cover ? [PRODUCT_CARD.needsPhoto] : [])]

  return (
    <div className='flex flex-col gap-3 w-full max-w-60'>
      {cover ? (
        <CoverTile photo={cover} onRemove={(photoId) => actions.removePhoto(id, photoId)} />
      ) : (
        <PhotoPicker onAdd={add} className='aspect-[3/4] flex flex-col items-center justify-center gap-2 p-4 text-center rounded-md border border-dashed border-line-strong bg-inset hover:bg-tonal transition-colors'>
          <MdOutlineAddPhotoAlternate className='text-[32px] text-accent' aria-hidden='true' />
          <span className='text-sm font-medium text-ink'>{PRODUCT_CARD.addPhotos}</span>
        </PhotoPicker>
      )}

      {cover && (
        <ul className='flex flex-wrap gap-2'>
          {others.map((photo) => (
            <ThumbTile key={photo.id} photo={photo} onRemove={(photoId) => actions.removePhoto(id, photoId)} onMakeCover={(photoId) => actions.makeCover(id, photoId)} />
          ))}
          {photos.length < PHOTO_RULES.maxPerProduct && (
            <li>
              <PhotoPicker onAdd={add} className='w-14 aspect-[3/4] flex items-center justify-center rounded-md border border-dashed border-line-strong text-accent hover:bg-tonal transition-colors'>
                <MdAdd className='text-[22px]' aria-label={PRODUCT_CARD.addPhotos} />
              </PhotoPicker>
            </li>
          )}
        </ul>
      )}

      <p className='text-sm text-muted'>{PRODUCT_CARD.photos(photos.length)}</p>

      {messages.map((message) => (
        <p key={message} role='alert' className='text-sm text-danger'>
          {message}
        </p>
      ))}
    </div>
  )
}

export default ProductPhotos
