import type { EcwidProduct } from '@/types'

async function loadData(id: string = ''): Promise<[EcwidProduct | EcwidProduct[], unknown]> {
  try {
    const baseUrl = `https://app.ecwid.com/api/v3/${import.meta.env.VITE_STORE_ID}/products`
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
