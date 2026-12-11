import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createMemoryHistory, createRouter } from 'vue-router'
import type { Card as ApiCard } from '@/api/cards'
import { getMyCollection } from '@/api/collection'
import { getRarities } from '@/api/rarities'
import CollectionView from '@/views/collection/CollectionView.vue'

vi.mock('@/api/collection')
vi.mock('@/api/rarities')

function apiCard(id: number, title: string): ApiCard {
  return {
    id: String(id),
    title,
    description: null,
    imageUrl: `/media/card-${id}.png`,
    rarity: { id: '1', name: 'Mid', sortOrder: 1 },
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
    categories: [],
    types: [],
  }
}

async function mountCollection() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/profile/collection', name: 'collection_list', component: CollectionView },
      { path: '/boosters', name: 'booster_list', component: { template: '<div />' } },
    ],
  })
  await router.push('/profile/collection')
  const wrapper = mount(CollectionView, { global: { plugins: [router] } })
  await flushPromises()
  return wrapper
}

describe('CollectionView', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(getRarities).mockResolvedValue([{ id: '1', name: 'Mid', sortOrder: 1 }])
  })

  it('shows the owned cards with the copy count of a duplicate', async () => {
    vi.mocked(getMyCollection).mockResolvedValue([
      { quantity: 3, card: apiCard(5, 'Tung') },
      { quantity: 1, card: apiCard(7, 'Dawg') },
    ])
    const wrapper = await mountCollection()

    expect(wrapper.text()).toContain('Tung')
    expect(wrapper.text()).toContain('Dawg')
    const counts = wrapper.findAll('.panel__quantity')
    expect(counts).toHaveLength(1)
    expect(counts[0]?.text()).toBe('×3')
    expect(counts[0]?.attributes('aria-label')).toBe('3 exemplaires')
  })

  it('points to the shop when the collection is empty', async () => {
    vi.mocked(getMyCollection).mockResolvedValue([])
    const wrapper = await mountCollection()

    expect(wrapper.text()).toContain("Vous n'avez encore aucune carte.")
    expect(wrapper.get('a.collection__shop').attributes('href')).toBe('/boosters')
  })

  it('never shows a raw back-end message', async () => {
    vi.mocked(getMyCollection).mockRejectedValue(new Error('boom'))
    const wrapper = await mountCollection()

    expect(wrapper.get('[role="alert"]').text()).toBe('Une erreur est survenue, réessayez.')
  })
})
