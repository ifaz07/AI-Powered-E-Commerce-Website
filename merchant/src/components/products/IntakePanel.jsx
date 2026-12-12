import { MdOutlineAddPhotoAlternate } from 'react-icons/md'
import { INTAKE_PANEL } from '../../config/productsContent.js'
import Panel from '../Panel.jsx'
import PhotoPicker from './PhotoPicker.jsx'
import StepLabel from './StepLabel.jsx'

// Step 1: a slim strip to choose up to 5 photos at once. Each photo starts its own product.
function IntakePanel({ intake, notices = [] }) {
  return (
    <Panel title={INTAKE_PANEL.title} text={INTAKE_PANEL.text} aside={<StepLabel>{INTAKE_PANEL.step}</StepLabel>}>
      <PhotoPicker
        onAdd={intake.add}
        disabled={intake.isFull}
        className='flex flex-col sm:flex-row items-center gap-4 px-6 py-5 rounded-md border border-dashed border-line-strong bg-inset hover:bg-tonal transition-colors'
      >
        <MdOutlineAddPhotoAlternate className='text-[36px] text-accent shrink-0' aria-hidden='true' />
        <span className='flex flex-col gap-0.5 text-center sm:text-left sm:flex-1'>
          <span className='text-sm font-medium text-ink'>{INTAKE_PANEL.drop}</span>
          <span className='text-sm text-muted'>{INTAKE_PANEL.rules}</span>
        </span>
        <span className='px-4 py-2 rounded-md bg-surface text-xs font-semibold uppercase tracking-wider text-accent shadow-xs shrink-0'>{INTAKE_PANEL.browse}</span>
      </PhotoPicker>

      {notices.map((notice) => (
        <p key={notice} role='alert' className='text-sm text-danger'>
          {notice}
        </p>
      ))}
    </Panel>
  )
}

export default IntakePanel
