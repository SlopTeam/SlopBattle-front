import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import { getCardsPage } from '@/api/cards'
import { getCardTypes } from '@/api/cardTypes'
import { getCategories } from '@/api/categories'
import { ApiError } from '@/api/client'
import { getRarities } from '@/api/rarities'
import CatalogueView from '@/views/collection/CatalogueView.vue'

vi.mock('@/api/cards')
vi.mock('@/api/cardTypes')
vi.mock('@/api/categories')
vi.mock('@/api/rarities')

async function mountCatalogue() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/catalogue', name: 'catalogue', component: CatalogueView },
      { path: '/login', name: 'login', component: { template: '<div />' } },
    ],
  })
  await router.push('/catalogue')
  const wrapper = mount(CatalogueView, { global: { plugins: [router] } })
  // The first page is scheduled on a timer
  await new Promise((resolve) => setTimeout(resolve))
  await flushPromises()
  return wrapper
}

describe('CatalogueView', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(getCategories).mockResolvedValue([])
    vi.mocked(getCardTypes).mockResolvedValue([])
    vi.mocked(getRarities).mockResolvedValue([])
  })

  it('offers a login link that comes back to the catalogue when the visitor is logged out', async () => {
    vi.mocked(getCardsPage).mockRejectedValue(new ApiError('Unauthorized', { status: 401 }))
    const wrapper = await mountCatalogue()

    const alert = wrapper.get('[role="alert"]')
    expect(alert.text()).toContain('Connectez-vous pour voir les cartes.')
    expect(alert.get('a').text()).toBe('Se connecter')
    expect(alert.get('a').attributes('href')).toBe('/login?redirect=/catalogue')
  })

  it('shows no login link for any other error', async () => {
    vi.mocked(getCardsPage).mockRejectedValue(new Error('boom'))
    const wrapper = await mountCatalogue()

    const alert = wrapper.get('[role="alert"]')
    expect(alert.text()).toBe('Une erreur est survenue, réessayez.')
    expect(alert.find('a').exists()).toBe(false)
  })
})
