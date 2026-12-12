// The top of every page: a title, a line of text and the page's actions.
function PageHeading({ title, text, actions }) {
  return (
    <header className='flex flex-col lg:flex-row lg:items-end justify-between gap-6'>
      <div className='max-w-3xl'>
        <h1 className='font-display text-4xl lg:text-5xl text-ink tracking-tight leading-tight'>{title}</h1>
        {text && <p className='text-base font-light text-muted mt-2 leading-relaxed'>{text}</p>}
      </div>
      {actions && <div className='flex flex-wrap items-center gap-2.5'>{actions}</div>}
    </header>
  )
}

export default PageHeading
