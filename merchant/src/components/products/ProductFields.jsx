import { CATEGORIES, LIMITS, PRODUCT_CARD } from '../../config/productsContent.js'
import TextInput from '../TextInput.jsx'

// A product's title, category, price and story.
function ProductFields({ product, problems, actions }) {
  const { id } = product
  const text = PRODUCT_CARD.fields
  const bind = (name) => ({ value: product[name], error: problems?.[name], onChange: (e) => actions.setField(id, name, e.target.value) })

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 content-start'>
      <div className='sm:col-span-2'>
        <TextInput label={text.name} maxLength={LIMITS.titleMax} required {...bind('title')} />
      </div>
      <TextInput as='select' label={text.category} required {...bind('category')}>
        <option value=''>{text.chooseCategory}</option>
        {CATEGORIES.map(({ id: categoryId, label }) => (
          <option key={categoryId} value={categoryId}>
            {label}
          </option>
        ))}
      </TextInput>
      <TextInput label={text.price} inputMode='numeric' required {...bind('price')} onChange={(e) => actions.setPrice(id, e.target.value)} />
      <div className='sm:col-span-2'>
        <TextInput label={text.fabric} maxLength={LIMITS.fabricMax} {...bind('fabric')} />
      </div>
      <div className='sm:col-span-2'>
        <TextInput as='textarea' rows={3} label={text.story} maxLength={LIMITS.storyMax} {...bind('story')} />
      </div>
    </div>
  )
}

export default ProductFields
