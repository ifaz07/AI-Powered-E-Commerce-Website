import { useSearchParams } from 'react-router-dom'
import PageHeading from '../components/PageHeading.jsx'
import SaveBar from '../components/settings/SaveBar.jsx'
import SettingsModule from '../components/settings/SettingsModule.jsx'
import Segmented from '../components/Segmented.jsx'
import { SETTINGS_MODULES, SETTINGS_PAGE } from '../config/settingsContent.js'
import { useSettingsForm } from '../hooks/useSettingsForm.js'

const tabs = SETTINGS_MODULES.map(({ id, portal }) => ({ id, label: portal }))

// One form for all sections, so edits made in one tab are kept while you look at another. The open tab is in the address (?section=).
function Settings() {
  const form = useSettingsForm()
  const [params, setParams] = useSearchParams()
  const module = SETTINGS_MODULES.find(({ id }) => id === params.get('section')) ?? SETTINGS_MODULES[0]

  return (
    <form onSubmit={form.submit} noValidate className='flex-1 flex flex-col gap-8'>
      <PageHeading eyebrow={SETTINGS_PAGE.eyebrow} title={SETTINGS_PAGE.title} text={SETTINGS_PAGE.text} />

      <Segmented variant='tabs' label={SETTINGS_PAGE.portals} options={tabs} value={module.id} onChange={(section) => setParams({ section }, { replace: true })} />

      <div className='flex-1 flex flex-col gap-8'>
        <SettingsModule module={module} form={form} />
        <SaveBar dirtyCount={form.dirtyCount} errorCount={form.errorCount} message={form.message} onDiscard={form.discard} />
      </div>
    </form>
  )
}

export default Settings
