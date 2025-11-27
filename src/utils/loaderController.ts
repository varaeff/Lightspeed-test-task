import { loadData } from '@/api'
import type { EcwidProduct, EcwidCategory } from '@/types'

const loaderController = async (productQuery: boolean = true, id: string = '') => {
  const workData = await loadData(productQuery, id)
  let errorMsg: string = ''
  let output = undefined

  if (workData[1]) {
    if (workData[1] instanceof Error) {
      errorMsg = workData[1].message
    } else {
      errorMsg = String(workData[1])
    }

    const output = id ? undefined : []

    return { output, errorMsg }
  }

  if (productQuery) {
    output = id ? (workData[0] as EcwidProduct) : (workData[0] as EcwidProduct[])
  } else {
    output = id ? (workData[0] as EcwidCategory) : (workData[0] as EcwidCategory[])
  }

  return { output, errorMsg }
}

export default loaderController
