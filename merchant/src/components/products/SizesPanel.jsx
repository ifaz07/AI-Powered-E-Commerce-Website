import { MdAdd } from 'react-icons/md'
import { buttonMotion, labelClass } from '../../config/ui.js'
import { SIZES_PANEL } from '../../config/productsContent.js'
import Button from '../Button.jsx'
import Panel from '../Panel.jsx'
import SizeRows from './SizeRows.jsx'
import StepLabel from './StepLabel.jsx'

// Step 2: the sizes every product in the batch uses, and what each one measures. Stock is entered on each product.
function SizesPanel({ shared, problems }) {
  const { rows, isFull, has, add, update, remove } = shared

  return (
    <Panel title={SIZES_PANEL.title} text={SIZES_PANEL.text} aside={<StepLabel>{SIZES_PANEL.step}</StepLabel>}>
      <div className='flex flex-col gap-2'>
        <span className={labelClass}>{SIZES_PANEL.quickAdd}</span>
        <div className='flex flex-wrap items-center gap-2'>
          {SIZES_PANEL.presets.map((label) => {
            const added = has(label)
            return (
              <button
                key={label}
                type='button'
                disabled={added || isFull}
                onClick={() => add(label)}
                className={`px-4 py-1.5 rounded-md border text-sm font-medium cursor-pointer disabled:cursor-not-allowed ${buttonMotion} ${
                  added ? 'bg-accent border-accent text-white' : 'bg-inset border-line text-muted hover:border-accent hover:text-accent disabled:opacity-50'
                }`}
              >
                {label}
              </button>
            )
          })}
          <Button variant='secondary' icon={MdAdd} disabled={isFull} onClick={() => add()}>
            {SIZES_PANEL.addCustom}
          </Button>
        </div>
      </div>

      <SizeRows rows={rows} problems={problems?.rows} withStock={false} onChange={update} onRemove={remove} />

      {problems?.general && (
        <p role='alert' className='text-sm text-danger'>
          {problems.general}
        </p>
      )}
    </Panel>
  )
}

export default SizesPanel
