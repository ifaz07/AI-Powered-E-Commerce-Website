import { MdClose } from 'react-icons/md'
import { PHOTO_TILE, PRODUCT_CARD } from '../../config/productsContent.js'

// Any photo other than the cover: small. Pressing the photo makes it the cover.
function ThumbTile({ photo, onRemove, onMakeCover }) {
  return (
    <li className='relative w-14 aspect-[3/4] rounded-md overflow-hidden bg-tonal'>
      <button type='button' onClick={() => onMakeCover(photo.id)} title={PHOTO_TILE.makeCover} aria-label={PRODUCT_CARD.makeCover(photo.name)} className='absolute inset-0 cursor-pointer'>
        <img src={photo.url} alt='' className='w-full h-full object-cover' />
      </button>
      <button
        type='button'
        onClick={() => onRemove(photo.id)}
        aria-label={`Remove ${photo.name}`}
        className='absolute top-1 right-1 w-5 h-5 rounded-full bg-ink/70 text-white flex items-center justify-center hover:bg-ink transition-colors cursor-pointer'
      >
        <MdClose className='text-[12px]' aria-hidden='true' />
      </button>
    </li>
  )
}

export default ThumbTile
