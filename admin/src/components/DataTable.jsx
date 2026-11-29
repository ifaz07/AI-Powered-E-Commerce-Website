import { labelClass } from '../config/ui.js'
import EmptyState from './EmptyState.jsx'

const align = { left: 'text-left', center: 'text-center', right: 'text-right' }

const onKey = (select, id) => (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return
  e.preventDefault()
  select(id)
}

// A table. columns are { key, label, align, render(row) }. Give it onSelect to make rows pickable (selectedId marks the chosen one).
function DataTable({ columns, rows, rowKey, empty, minWidth = 720, selectedId, onSelect }) {
  if (rows.length === 0) return <EmptyState {...empty} />

  return (
    <div className='overflow-x-auto -mx-6 lg:-mx-8'>
      <table className='w-full text-left text-sm border-collapse' style={{ minWidth }}>
        <thead>
          <tr className={`${labelClass} bg-inset`}>
            {columns.map(({ key, label, align: side = 'left' }) => (
              <th key={key} scope='col' className={`py-3.5 px-3 first:pl-6 lg:first:pl-8 last:pr-6 lg:last:pr-8 ${align[side]}`}>
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className='divide-y divide-line'>
          {rows.map((row) => {
            const id = rowKey(row)
            const selected = id === selectedId
            return (
              <tr
                key={id}
                tabIndex={onSelect ? 0 : undefined}
                aria-current={selected || undefined}
                onClick={onSelect ? () => onSelect(id) : undefined}
                onKeyDown={onSelect ? onKey(onSelect, id) : undefined}
                className={`transition-colors ${onSelect ? 'cursor-pointer' : ''} ${selected ? 'bg-accent-soft/60 shadow-[inset_3px_0_0_var(--color-accent)]' : 'hover:bg-inset'}`}
              >
                {columns.map(({ key, align: side = 'left', render }) => (
                  <td key={key} className={`py-4 px-3 first:pl-6 lg:first:pl-8 last:pr-6 lg:last:pr-8 align-middle ${align[side]}`}>
                    {render(row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
