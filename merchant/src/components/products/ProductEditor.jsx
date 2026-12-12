import { MdOutlineDelete } from 'react-icons/md'
import { PRODUCT_CARD } from '../../config/productsContent.js'
import Button from '../Button.jsx'
import ProductFields from './ProductFields.jsx'
import ProductPhotos from './ProductPhotos.jsx'
import ProductSizes from './ProductSizes.jsx'
import ProductTabs from './ProductTabs.jsx'
import StepLabel from './StepLabel.jsx'

// Step 3: one product at a time. The tabs switch between the products of the batch.
function ProductEditor({ products, product, sharedRows, errors, notices, actions }) {
  const problems = errors?.products[product.id]

  return (
    <section className='bg-surface border border-line rounded-lg shadow-xs'>
      <header className='flex items-center justify-between gap-3 pl-2 pr-4 lg:pr-6 border-b border-line'>
        <div className='min-w-0'>
          <ProductTabs products={products} activeId={product.id} problems={errors?.products} onSelect={actions.setActive} />
        </div>
        <div className='flex items-center gap-4 shrink-0'>
          <span className='hidden lg:block'>
            <StepLabel>{PRODUCT_CARD.step}</StepLabel>
          </span>
          <Button variant='secondary' icon={MdOutlineDelete} onClick={() => actions.remove(product.id)}>
            {PRODUCT_CARD.remove}
          </Button>
        </div>
      </header>

      <div className='p-6 lg:p-8 flex flex-col gap-8'>
        <div className='grid grid-cols-1 md:grid-cols-[15rem_minmax(0,1fr)] gap-8'>
          <ProductPhotos product={product} notices={notices[product.id]} missing={Boolean(problems?.photo)} actions={actions} />
          <ProductFields product={product} problems={problems} actions={actions} />
        </div>
        <div className='pt-8 border-t border-line'>
          <ProductSizes product={product} sharedRows={sharedRows} problems={problems?.sizes} actions={actions} />
        </div>
      </div>
    </section>
  )
}

export default ProductEditor
