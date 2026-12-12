import { MdOutlineCheckroom } from 'react-icons/md'

// A small piece photo. Without a photo it shows a neutral box, so rows keep their shape.
function Thumb({ src, className = 'w-11 h-14' }) {
  if (src) return <img src={src} alt='' loading='lazy' className={`${className} object-cover rounded-md bg-tonal shrink-0`} />

  return (
    <span className={`${className} rounded-md bg-tonal text-outline flex items-center justify-center shrink-0`}>
      <MdOutlineCheckroom className='text-[22px]' aria-hidden='true' />
    </span>
  )
}

export default Thumb
