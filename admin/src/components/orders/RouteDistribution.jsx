import { ROUTES_PANEL } from '../../config/ordersContent.js'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

const bars = ['bg-accent', 'bg-terracotta-soft-strong', 'bg-tertiary', 'bg-terracotta']

// Orders per region as bars. The share is each region's part of all orders that have a region.
function RouteDistribution({ orders, className }) {
  const counts = new Map()
  orders.forEach(({ region }) => region && counts.set(region, (counts.get(region) ?? 0) + 1))
  const byRegion = [...counts].map(([region, count]) => ({ region, count })).sort((a, b) => b.count - a.count)
  const handled = byRegion.reduce((sum, { count }) => sum + count, 0)

  return (
    <Panel className={className}>
      <header>
        <p className='text-xs uppercase tracking-widest text-accent'>{ROUTES_PANEL.eyebrow}</p>
        <h2 className='font-display text-3xl text-ink'>{ROUTES_PANEL.title}</h2>
      </header>
      {byRegion.length === 0 ? (
        <EmptyState {...ROUTES_PANEL.empty} />
      ) : (
        <div className='flex flex-col gap-5'>
          <div className='flex items-baseline justify-between text-sm'>
            <h3 className='font-medium text-ink'>{ROUTES_PANEL.subtitle}</h3>
            <span className='text-muted'>Total handled: {handled.toLocaleString('en-BD')} shipments</span>
          </div>
          <ul className='flex flex-col gap-4'>
            {byRegion.map(({ region, count }, index) => {
              const share = Math.round((count / handled) * 1000) / 10
              return (
                <li key={region} className='flex flex-col gap-1.5'>
                  <div className='flex items-baseline justify-between gap-3 text-sm'>
                    <span className='text-muted'>{region}</span>
                    <span className='text-ink'>
                      {share}% • {count} {count === 1 ? 'order' : 'orders'}
                    </span>
                  </div>
                  <div className='h-1.5 rounded-sm bg-tonal overflow-hidden' role='img' aria-label={`${region}: ${share}% of orders`}>
                    <div className={`h-full ${bars[index % bars.length]}`} style={{ width: `${share}%` }} />
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </Panel>
  )
}

export default RouteDistribution
