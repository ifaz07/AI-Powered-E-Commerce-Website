import { labelClass } from '../config/ui.js'
import EmptyState from './EmptyState.jsx'

const align = { left: 'text-left', center: 'text-center', right: 'text-right' }

// A table inside a Panel. columns are { key, label, align, render(row) }.
function DataTable({ columns, rows, rowKey, empty, minWidth = 720 }) {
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
          {rows.map((row) => (
            <tr key={rowKey(row)} className='hover:bg-inset transition-colors'>
              {columns.map(({ key, align: side = 'left', render }) => (
                <td key={key} className={`py-4 px-3 first:pl-6 lg:first:pl-8 last:pr-6 lg:last:pr-8 align-middle ${align[side]}`}>
                  {render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
