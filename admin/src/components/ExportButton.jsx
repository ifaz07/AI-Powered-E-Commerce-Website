import { MdFileDownload } from 'react-icons/md'
import { downloadCsv } from '../utils/csv.js'
import Button from './Button.jsx'

// Downloads the rows that are on screen as a spreadsheet file. Switched off while there is nothing to export.
function ExportButton({ label, filename, columns, rows }) {
  const empty = rows.length === 0

  return (
    <Button variant='secondary' icon={MdFileDownload} disabled={empty} title={empty ? 'There is nothing to export yet.' : undefined} onClick={() => downloadCsv(filename, columns, rows)}>
      {label}
    </Button>
  )
}

export default ExportButton
