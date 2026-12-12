// The sizes a product really has: its own rows, or the shared rows with this product's stock filled in. Unnamed rows are skipped.
export const sizesOf = (product, sharedRows) =>
  (product.ownSizes ? product.ownRows : sharedRows.map((row) => ({ ...row, stock: product.stock[row.id] ?? '' }))).filter((row) => row.label.trim())

export const sizeTotal = (rows) => rows.reduce((total, row) => total + Number(row.stock || 0), 0)
