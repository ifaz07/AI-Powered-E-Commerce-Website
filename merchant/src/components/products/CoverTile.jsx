import { MdClose } from 'react-icons/md'
import { PHOTO_TILE } from '../../config/productsContent.js'

// The cover photo: large, tagged, with a remove button.
function CoverTile({ photo, onRemove }) {
  return (
    <div className='relative aspect-[3/4] rounded-md overflow-hidden bg-tonal'>
      <img src={photo.url} alt='Cover photo preview' className='absolute inset-0 w-full h-full object-cover' />
      <span className='absolute top-2 left-2 px-2 py-0.5 rounded-sm bg-accent text-white text-xs font-semibold uppercase tracking-wider'>{PHOTO_TILE.cover}</span>
      <button
        type='button'
        onClick={() => onRemove(photo.id)}
        aria-label={`Remove ${photo.name}`}
        className='absolute top-2 right-2 w-7 h-7 rounded-full bg-ink/70 text-white flex items-center justify-center hover:bg-ink transition-colors cursor-pointer'
      >
        <MdClose className='text-[16px]' aria-hidden='true' />
      </button>
    </div>
  )
}

export default CoverTile
