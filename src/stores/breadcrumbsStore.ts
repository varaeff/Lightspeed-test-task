import { defineStore } from 'pinia'

interface Crumb {
  name: string
  path: string
  clickable: boolean
}

interface BreadcrumbsState {
  crumbs: Crumb[]
}

export const useBreadcrumbsStore = defineStore('breadcrumbsStore', {
  state: (): BreadcrumbsState => ({
    crumbs: [{ name: 'Store', path: '/', clickable: false }],
  }),

  actions: {
    setBreadcrumbs(path: string) {
      const baseCrumb: Crumb = { name: 'Store', path: '/', clickable: true }

      if (path === '/' || path === '') {
        this.crumbs = [{ ...baseCrumb, clickable: false }]
        return
      }

      let crumbs: Crumb[] = [baseCrumb]

      if (path.includes('cart')) {
        crumbs.push({ name: 'Cart', path, clickable: false })
      } else {
        const categories = this.crumbs.filter(
          (c) => c.name === 'Category' || c.name === 'Subcategory',
        )
        crumbs.push(...categories.map((c) => ({ ...c, clickable: true })))

        if (path.includes('category')) {
          const id = path.split('=')[1] || ''
          const existsIndex = crumbs.findIndex((c) => c.path.includes(id))
          if (existsIndex !== -1) {
            crumbs = crumbs.slice(0, existsIndex + 1)
          } else {
            const lastName = crumbs[crumbs.length - 1]?.name
            const name = lastName === 'Category' ? 'Subcategory' : 'Category'
            crumbs.push({ name, path, clickable: true })
          }
        } else if (path.includes('product')) {
          crumbs.push({ name: 'Product', path, clickable: true })
        }
      }

      this.crumbs = crumbs.map((c, i, arr) => ({ ...c, clickable: i !== arr.length - 1 }))

      if (this.crumbs.length === 1) {
        this.crumbs[0]!.clickable = false
      }
    },
  },
})
