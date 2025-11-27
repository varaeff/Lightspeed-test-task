import type { EcwidProduct, EcwidCategory } from '@/types'

async function loadData(
  productQuery: boolean,
  id: string,
): Promise<[EcwidProduct | EcwidProduct[] | EcwidCategory | EcwidCategory[], unknown]> {
  try {
    const queryType = productQuery ? 'products' : 'categories'
    const baseUrl = `https://app.ecwid.com/api/v3/${import.meta.env.VITE_STORE_ID}/${queryType}`
    const url = id ? `${baseUrl}/${id}` : baseUrl

    const response = await fetch(url, {
      headers: {
        Authorization: import.meta.env.VITE_AUTHORIZATION_KEY,
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`)
    }

    const data = await response.json()

    if (id) {
      return [data, '']
    }

    return [data.items, '']
  } catch (e: unknown) {
    return [[], e]
  }
}

export default loadData
