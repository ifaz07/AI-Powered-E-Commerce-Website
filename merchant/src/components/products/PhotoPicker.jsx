import { PHOTO_RULES } from '../../config/productsContent.js'

// Anything that opens the file chooser: click it, or drop photos on it. Several photos can be chosen at once.
function PhotoPicker({ onAdd, disabled = false, className = '', children }) {
  return (
    <label
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        if (!disabled) onAdd(e.dataTransfer.files)
      }}
      className={`${className} ${disabled ? 'opacity-60' : 'cursor-pointer'} focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-accent`}
    >
      <input
        type='file'
        multiple
        disabled={disabled}
        accept={PHOTO_RULES.types.join(',')}
        className='sr-only'
        onChange={(e) => {
          onAdd(e.target.files)
          e.target.value = ''
        }}
      />
      {children}
    </label>
  )
}

export default PhotoPicker
