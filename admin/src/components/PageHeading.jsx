// The top of every page. "eyebrow" is a small line above the title: text, or a list of crumbs (the second to last one is highlighted).
function PageHeading({ eyebrow, title, accent, text, actions }) {
  const crumbs = Array.isArray(eyebrow) ? eyebrow : null

  return (
    <header className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
      <div className='max-w-3xl'>
        {eyebrow && (
          <p className='flex flex-wrap items-center gap-2 text-xs uppercase tracking-widest text-muted mb-3'>
            {crumbs ? (
              crumbs.map((crumb, index) => (
                <span key={crumb} className='flex items-center gap-2'>
                  {index > 0 && <span className='text-outline/50'>/</span>}
                  <span className={index === crumbs.length - 2 ? 'text-accent font-medium' : ''}>{crumb}</span>
                </span>
              ))
            ) : (
              <>
                <span className='w-1.5 h-1.5 rounded-full bg-accent' aria-hidden='true' />
                {eyebrow}
              </>
            )}
          </p>
        )}
        <h1 className='font-display text-4xl lg:text-5xl text-ink tracking-tight leading-tight'>
          {title}
          {accent && <span className='italic text-accent'> {accent}</span>}
        </h1>
        {text && <p className='text-base font-light text-muted mt-2 leading-relaxed'>{text}</p>}
      </div>
      {actions && <div className='flex flex-wrap items-center gap-2.5'>{actions}</div>}
    </header>
  )
}

export default PageHeading
