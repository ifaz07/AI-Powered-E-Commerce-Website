import { MdSearch } from 'react-icons/md'

// A search box with a magnifier. Pass disabled and a title when there is nothing to search yet.
function SearchInput({ label, className = '', ...props }) {
  return (
    <label className={`relative block ${className}`}>
      <span className='sr-only'>{label}</span>
      <MdSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]' aria-hidden='true' />
      <input
        type='search'
        className='w-full h-11 pl-10 pr-3 text-sm bg-surface border border-line text-ink placeholder:text-outline rounded-md focus:outline-none focus:border-accent disabled:cursor-not-allowed disabled:opacity-70'
        {...props}
      />
    </label>
  )
}

export default SearchInput
