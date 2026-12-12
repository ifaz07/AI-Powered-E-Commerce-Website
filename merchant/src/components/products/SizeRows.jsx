import SizeRow from './SizeRow.jsx'

// The size rows as a grid that grows with the screen, so a wide window shows several side by side. problems are keyed by row id.
// Used for the shared sizes and for a product's own sizes.
function SizeRows({ rows, problems = {}, withStock, onChange, onRemove }) {
  if (rows.length === 0) return null

  return (
    <ul className='grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-x-6 gap-y-3'>
      {rows.map((row) => (
        <SizeRow key={row.id} row={row} problems={problems[row.id]} withStock={withStock} onChange={onChange} onRemove={onRemove} />
      ))}
    </ul>
  )
}

export default SizeRows
