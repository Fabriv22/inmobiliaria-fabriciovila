// Reduce una foto para guardarla dentro del documento de Firestore (límite de 1 MiB por documento).
// Intenta con calidad decreciente hasta que entre en ~450 KB.
const MAX_CHARS = 600_000

export async function compressImage(file, maxWidth = 960) {
  const bitmap = await createImageBitmap(file)
  let width = Math.min(bitmap.width, maxWidth)

  for (const quality of [0.74, 0.6, 0.5, 0.4]) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round((bitmap.height * width) / bitmap.width)
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const dataUrl = canvas.toDataURL('image/jpeg', quality)
    if (dataUrl.length <= MAX_CHARS) return dataUrl
    width = Math.round(width * 0.85)
  }
  throw new Error('La imagen es demasiado pesada. Probá con una más chica.')
}
