import { ACTIONS } from '../../config/productsContent.js'
import Button from '../Button.jsx'
import FormStatus from '../FormStatus.jsx'

// The bar under the whole form. Both buttons check every product; nothing is saved until the product service exists.
function ProductActions({ count, message, onSaveDraft }) {
  return (
    <div className='mt-auto flex flex-wrap items-center justify-end gap-4 pt-6 border-t border-line'>
      <div className='mr-auto'>
        <FormStatus message={message} />
      </div>
      <Button variant='secondary' disabled={count === 0} onClick={onSaveDraft}>
        {ACTIONS.saveDraft(count)}
      </Button>
      <Button type='submit' disabled={count === 0}>
        {ACTIONS.publish(count)}
      </Button>
    </div>
  )
}

export default ProductActions
