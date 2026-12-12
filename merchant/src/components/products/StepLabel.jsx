// "Step 1" and so on, shown at the right of a studio panel's title.
function StepLabel({ children }) {
  return <span className='shrink-0 whitespace-nowrap text-xs uppercase tracking-widest text-muted'>{children}</span>
}

export default StepLabel
