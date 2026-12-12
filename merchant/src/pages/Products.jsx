import PageHeading from '../components/PageHeading.jsx'
import IntakePanel from '../components/products/IntakePanel.jsx'
import ProductActions from '../components/products/ProductActions.jsx'
import ProductEditor from '../components/products/ProductEditor.jsx'
import SizesPanel from '../components/products/SizesPanel.jsx'
import StorefrontPreview from '../components/products/StorefrontPreview.jsx'
import { INTAKE_PANEL, PRODUCTS_PAGE } from '../config/productsContent.js'
import { useBatchForm } from '../hooks/useBatchForm.js'
import { sizesOf } from '../utils/batch.js'

function Products() {
  const { products, activeId, errors, notices, message, intake, shared, product, saveDraft, publish } = useBatchForm()
  const activeIndex = Math.max(0, products.findIndex(({ id }) => id === activeId))
  const active = products[activeIndex]

  return (
    <form onSubmit={publish} noValidate className='flex-1 flex flex-col gap-8'>
      <PageHeading
        title={PRODUCTS_PAGE.title}
        text={PRODUCTS_PAGE.text}
        actions={
          <span role='status' className='px-3 py-1.5 rounded-md bg-tonal text-sm font-medium text-muted'>
            {INTAKE_PANEL.counter(products.length)}
          </span>
        }
      />

      <IntakePanel intake={intake} notices={notices.batch} />
      <SizesPanel shared={shared} problems={errors?.shared} />

      {active && (
        <div className='grid grid-cols-1 xl:grid-cols-12 gap-8 items-start'>
          <div className='xl:col-span-8 min-w-0'>
            <ProductEditor products={products} product={active} sharedRows={shared.rows} errors={errors} notices={notices} actions={product} />
          </div>
          <div className='xl:col-span-4 xl:sticky xl:top-28'>
            <StorefrontPreview product={active} number={activeIndex + 1} sizes={sizesOf(active, shared.rows)} />
          </div>
        </div>
      )}

      <ProductActions count={products.length} message={message} onSaveDraft={saveDraft} />
    </form>
  )
}

export default Products
