const generateGradient = (width = 200, height = 100) => {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createLinearGradient(0, 0, width, height)

  const c1 = `hsl(${Math.random() * 360}, 70%, 60%)`
  const c2 = `hsl(${Math.random() * 360}, 70%, 60%)`

  gradient.addColorStop(0, c1)
  gradient.addColorStop(1, c2)

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, width, height)

  return canvas.toDataURL('image/png')
}

export default generateGradient
