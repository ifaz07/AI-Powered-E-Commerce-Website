import { MdOutlineSave } from 'react-icons/md'
import { SETTINGS_PAGE } from '../../config/settingsContent.js'
import Button from '../Button.jsx'

// Sits under the open tab: how many settings changed, discard, and save.
function SaveBar({ dirtyCount, errorCount, message, onDiscard }) {
  const dirty = dirtyCount > 0

  return (
    <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-surface/95 backdrop-blur border border-line shadow-lg shadow-black/5'>
      <div className='text-sm text-muted' role='status'>
        {errorCount > 0 ? (
          <span className='text-danger'>
            Fix {errorCount} {errorCount === 1 ? 'setting' : 'settings'} before saving.
          </span>
        ) : message ? (
          message
        ) : dirty ? (
          <>
            Unsaved edits: <strong className='text-ink'>{dirtyCount}</strong> {dirtyCount === 1 ? 'setting' : 'settings'} changed.
          </>
        ) : (
          SETTINGS_PAGE.clean
        )}
      </div>
      <div className='flex items-center gap-3'>
        <button type='button' onClick={onDiscard} disabled={!dirty} className='px-3 py-2 text-sm font-semibold uppercase tracking-widest text-muted hover:text-ink disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer'>
          {SETTINGS_PAGE.discard}
        </button>
        <Button type='submit' icon={MdOutlineSave} disabled={!dirty}>
          {SETTINGS_PAGE.save}
        </Button>
      </div>
    </div>
  )
}

export default SaveBar
