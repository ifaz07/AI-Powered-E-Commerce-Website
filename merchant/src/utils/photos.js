import { PHOTO_RULES } from '../config/productsContent.js'

// Checks a chosen photo in the browser. Returns an error message, or an empty string when the photo is fine.
// The server must check type and size again when uploads exist.
export async function checkPhoto(file) {
  if (!PHOTO_RULES.types.includes(file.type)) return 'Use a JPG, PNG or WebP image.'
  if (file.size > PHOTO_RULES.maxBytes) return 'This image is larger than 5 MB.'

  try {
    const bitmap = await createImageBitmap(file)
    const { width, height } = bitmap
    bitmap.close()
    if (width < PHOTO_RULES.minWidth || height < PHOTO_RULES.minHeight) {
      return `This image is ${width} × ${height} px. It needs at least ${PHOTO_RULES.minWidth} × ${PHOTO_RULES.minHeight}.`
    }
  } catch {
    return 'This file could not be read as an image.'
  }

  return ''
}
