import { MdChevronLeft, MdChevronRight } from 'react-icons/md'

const arrowClass = 'p-1.5 rounded-md border border-line hover:bg-hover disabled:opacity-35 disabled:hover:bg-transparent transition-colors cursor-pointer disabled:cursor-not-allowed'

// "Showing 1–6 of 68 merchants" with page buttons. The page number starts at 0 and the list view owns it.
function Pagination({ page, total, pageSize, noun, onPage }) {
  const pages = Math.max(1, Math.ceil(total / pageSize))
  const from = total === 0 ? 0 : page * pageSize + 1
  const to = Math.min(total, (page + 1) * pageSize)

  return (
    <div className='flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-line text-sm text-muted'>
      <span>
        Showing <strong className='text-ink'>{total === 0 ? 0 : `${from}–${to}`}</strong> of {total.toLocaleString('en-BD')} {noun}
      </span>
      <div className='flex items-center gap-1'>
        <button type='button' aria-label='Previous page' disabled={page === 0} onClick={() => onPage(page - 1)} className={arrowClass}>
          <MdChevronLeft className='text-[18px]' aria-hidden='true' />
        </button>
        {pageWindow(page, pages).map((entry, index) =>
          entry === null ? (
            <span key={`gap-${index}`} className='px-1 text-outline'>
              …
            </span>
          ) : (
            <button
              key={entry}
              type='button'
              aria-current={entry === page ? 'page' : undefined}
              onClick={() => onPage(entry)}
              className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${entry === page ? 'bg-accent text-white font-medium' : 'text-ink hover:bg-hover'}`}
            >
              {entry + 1}
            </button>
          ),
        )}
        <button type='button' aria-label='Next page' disabled={page >= pages - 1} onClick={() => onPage(page + 1)} className={arrowClass}>
          <MdChevronRight className='text-[18px]' aria-hidden='true' />
        </button>
      </div>
    </div>
  )
}

// First page, last page and the pages next to the current one; a null is a gap ("…"). A list of 804 pages must not draw 804 buttons.
function pageWindow(page, pages) {
  const wanted = new Set([0, pages - 1, page - 1, page, page + 1].filter((n) => n >= 0 && n < pages))
  const sorted = [...wanted].sort((a, b) => a - b)
  return sorted.flatMap((n, index) => (index > 0 && n - sorted[index - 1] > 1 ? [null, n] : [n]))
}

export default Pagination
