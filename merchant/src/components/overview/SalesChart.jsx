import { formatPrice } from '../../config/currency.js'
import { SALES_PANEL } from '../../config/overviewContent.js'
import EmptyState from '../EmptyState.jsx'
import Panel from '../Panel.jsx'

// Sales as bars, one per day or week. Every bar's value is in its tooltip. Long periods label only the first and last bar.
function SalesChart({ series, range }) {
  const max = Math.max(...series.map(({ total }) => total))
  const total = series.reduce((sum, bar) => sum + bar.total, 0)
  const dateLabel = (date) => date.toLocaleDateString('en-BD', range.axis)
  const labelEach = series.length <= 7

  return (
    <Panel title={SALES_PANEL.title} text={`Each bar is one ${range.unit}.`} className='flex-1'>
      {max === 0 ? (
        <EmptyState {...SALES_PANEL.empty} />
      ) : (
        <div className='flex-1 flex flex-col gap-2'>
          <div role='img' aria-label={`${SALES_PANEL.title}: ${formatPrice(total)} in total`} className='flex-1 min-h-56 flex items-end gap-1 sm:gap-2 border-b border-line'>
            {series.map(({ total: value, date }) => (
              <div key={date.toISOString()} title={`${dateLabel(date)}: ${formatPrice(value)}`} className='flex-1 min-w-0 h-full flex items-end'>
                <div className='w-full rounded-t-sm bg-accent/85 hover:bg-accent transition-colors' style={{ height: `${(value / max) * 100}%`, minHeight: value > 0 ? 4 : 0 }} />
              </div>
            ))}
          </div>
          {labelEach ? (
            <div className='flex gap-1 sm:gap-2 text-xs text-muted' aria-hidden='true'>
              {series.map(({ date }) => (
                <span key={date.toISOString()} className='flex-1 min-w-0 text-center truncate'>
                  {dateLabel(date)}
                </span>
              ))}
            </div>
          ) : (
            <div className='flex justify-between text-xs text-muted' aria-hidden='true'>
              <span>{dateLabel(series[0].date)}</span>
              <span>{dateLabel(series.at(-1).date)}</span>
            </div>
          )}
        </div>
      )}
    </Panel>
  )
}

export default SalesChart
