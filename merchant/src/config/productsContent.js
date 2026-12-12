export const PRODUCTS_PAGE = {
  title: 'Product studio',
  text: 'Add up to 5 products at once. Write your sizes once and every product uses them, unless you give a product its own.',
}

// Must match the storefront's config/categories.js until a categories endpoint exists.
export const CATEGORIES = [
  { id: 'men', label: 'Men' },
  { id: 'women', label: 'Women' },
  { id: 'kids', label: 'Kids' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'footwear', label: 'Footwear' },
]

export const categoryLabel = (id) => CATEGORIES.find((category) => category.id === id)?.label ?? id

export const LOW_STOCK_LIMIT = 3

export const PRODUCT_STATUSES = {
  live: { label: 'Live', tone: 'info' },
  draft: { label: 'Draft', tone: 'accent' },
  hidden: { label: 'Hidden', tone: 'neutral' },
  lowStock: { label: 'Low stock', tone: 'terracotta' },
  outOfStock: { label: 'Out of stock', tone: 'neutral' },
}

export const LIMITS = {
  titleMin: 3,
  titleMax: 120,
  maxPrice: 1_000_000,
  maxStock: 9999,
  fabricMax: 120,
  storyMax: 500,
  maxSizes: 12,
  sizeLabelMax: 20,
  measurementMax: 60,
}

export const BATCH = { maxProducts: 5 }

export const PHOTO_RULES = {
  types: ['image/jpeg', 'image/png', 'image/webp'],
  maxBytes: 5 * 1024 * 1024,
  minWidth: 1200,
  minHeight: 1600,
  minPerProduct: 1,
  maxPerProduct: 5,
}

export const INTAKE_PANEL = {
  step: 'Step 1',
  title: 'Add products',
  text: `Choose up to ${BATCH.maxProducts} photos. Each photo becomes its own product, and every product can have up to ${PHOTO_RULES.maxPerProduct} photos.`,
  rules: '3:4 portrait, at least 1200 × 1600 px, JPG, PNG or WebP up to 5 MB each',
  drop: 'Drop your photos here, or choose several at once',
  browse: 'Browse files',
  counter: (count) => `${count} of ${BATCH.maxProducts} products`,
  full: `This batch already has ${BATCH.maxProducts} products. Remove one to add another.`,
  skipped: (count) => `Only ${BATCH.maxProducts} products fit in one batch, so ${count} ${count === 1 ? 'photo was' : 'photos were'} skipped.`,
}

export const PHOTO_TILE = { cover: 'Cover', makeCover: 'Make cover' }

export const SIZES_PANEL = {
  step: 'Step 2',
  title: 'Sizes for every product',
  text: 'Write your sizes once and every product in this batch uses them. You only enter how many are in stock for each product. A product that measures differently can have its own sizes. An M can be 34 inches for one maker and 32 for another.',
  presets: ['S', 'M', 'L', 'XL', 'XXL', 'One size'],
  quickAdd: 'Quick add',
  addCustom: 'Add custom size',
  columns: { label: 'Size', measurement: 'Measurement', stock: 'In stock' },
  labelPlaceholder: 'Size',
  measurementPlaceholder: 'e.g. Chest 34 in',
  stockPlaceholder: 'Stock',
  remove: 'Remove size',
  required: 'Add at least one size.',
}

export const PRODUCT_CARD = {
  step: 'Step 3',
  heading: (number) => `Product ${number}`,
  remove: 'Remove product',
  needsAttention: 'Needs attention',
  untitled: 'Untitled',
  addPhotos: 'Add photos',
  makeCover: (name) => `Make ${name} the cover`,
  photos: (count) => `${count} of ${PHOTO_RULES.maxPerProduct} photos`,
  photoFull: `This product already has ${PHOTO_RULES.maxPerProduct} photos.`,
  photoSkipped: (count) => `Only ${PHOTO_RULES.maxPerProduct} photos fit, so ${count} ${count === 1 ? 'was' : 'were'} skipped.`,
  needsPhoto: 'Add at least one photo.',
  fields: {
    name: 'Product title',
    category: 'Category',
    chooseCategory: 'Choose a category',
    price: 'Price (BDT)',
    fabric: 'Fabric and material',
    story: 'Story and care notes',
  },
  sizes: {
    title: 'Sizes and stock',
    ownLabel: 'This product has its own sizes and measurements',
    sharedHint: 'Uses your shared sizes. Enter how many of each are in stock.',
    noShared: 'Add your shared sizes in step 2 first, or give this product its own sizes.',
    stockOf: (label) => `${label} in stock`,
    addOwn: 'Add size',
    total: 'Total in stock',
  },
}

export const PREVIEW = {
  title: 'Storefront preview',
  untitled: 'Untitled piece',
  noSizes: 'Your sizes appear here',
}

export const ACTIONS = {
  saveDraft: (count) => (count === 1 ? 'Save as draft' : 'Save as drafts'),
  publish: (count) => `Publish ${count} ${count === 1 ? 'product' : 'products'}`,
  notSaved: 'Your details look good. Nothing is saved yet, because the product service is not connected.',
}
