import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { getAvailableBoosters, type ApiBooster } from '@/api/boosters'
import { ApiError } from '@/api/client'
import { getRarities } from '@/api/rarities'
import BoosterListView from '@/views/game/BoosterListView.vue'

vi.mock('@/api/boosters')
vi.mock('@/api/rarities')

function apiBooster(id: number, name: string): ApiBooster {
  return {
    id: String(id),
    name,
    type: 'Feu',
    price: 250,
    imageUrl: `/media/${id}.png`,
    numberOfCards: 5,
    rarities: [
      { dropRate: 62, rarity: { id: '1', name: 'Mid', sortOrder: 1 } },
      { dropRate: 38, rarity: { id: '2', name: 'Based', sortOrder: 2 } },
    ],
  }
}

async function mountView() {
  const wrapper = mount(BoosterListView)
  await flushPromises()
  return wrapper
}

describe('BoosterListView', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(getRarities).mockResolvedValue([
      { id: '1', name: 'Mid', sortOrder: 1 },
      { id: '2', name: 'Based', sortOrder: 2 },
    ])
  })

  it('shows a loading state, then the first booster', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    const wrapper = mount(BoosterListView)
    expect(wrapper.text()).toContain('Chargement…')
    await flushPromises()
    expect(wrapper.text()).not.toContain('Chargement…')
    expect(wrapper.get('h2').text()).toBe('Brasier Ancestral')
    expect(wrapper.text()).toContain('1 booster disponible')
  })

  it('shows the type, the card count, the rates and the price of the selected booster', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    const wrapper = await mountView()

    const text = wrapper.text()
    expect(text).toContain('Feu')
    expect(text).toContain('5 cartes')
    expect(text).toContain('Mid')
    expect(text).toContain('62 %')
    expect(text).toContain('Based')
    expect(text).toContain('38 %')
    expect(text).toContain('250 SlopCOIN')
  })

  it('keeps the purchase unavailable', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    const wrapper = await mountView()

    const buy = wrapper.findAll('button').find((button) => button.text() === 'Acheter le booster')
    expect(buy?.attributes('disabled')).toBeDefined()
  })

  it('follows the selection with the arrows, the dots and a click on a booster', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([
      apiBooster(1, 'Abysses Gelées'),
      apiBooster(2, 'Sylve Émeraude'),
      apiBooster(3, 'Brasier Ancestral'),
    ])
    const wrapper = await mountView()
    expect(wrapper.get('h2').text()).toBe('Abysses Gelées')
    expect(wrapper.get('[aria-label="Booster précédent"]').attributes('disabled')).toBeDefined()

    await wrapper.get('[aria-label="Booster suivant"]').trigger('click')
    expect(wrapper.get('h2').text()).toBe('Sylve Émeraude')

    await wrapper.get('[aria-label="Afficher le booster Brasier Ancestral"]').trigger('click')
    expect(wrapper.get('h2').text()).toBe('Brasier Ancestral')
    expect(wrapper.get('[aria-label="Booster suivant"]').attributes('disabled')).toBeDefined()

    await wrapper.get('.booster-list__pick:not(.booster-list__pick--selected)').trigger('click')
    expect(wrapper.get('h2').text()).not.toBe('Brasier Ancestral')
  })

  it('shows a message when no booster is available', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([])
    const wrapper = await mountView()
    expect(wrapper.text()).toContain("Aucun booster n'est disponible pour le moment.")
  })

  it('asks a logged-out visitor to log in', async () => {
    vi.mocked(getAvailableBoosters).mockRejectedValue(
      new ApiError('Unauthorized', { code: 'UNAUTHENTICATED', status: 401 }),
    )
    const wrapper = await mountView()
    expect(wrapper.get('[role="alert"]').text()).toBe('Connectez-vous pour voir les boosters.')
  })

  it('never shows a raw back-end message', async () => {
    vi.mocked(getAvailableBoosters).mockRejectedValue(new Error('boom'))
    const wrapper = await mountView()
    expect(wrapper.get('[role="alert"]').text()).toBe('Une erreur est survenue, réessayez.')
  })

  it('still shows the booster when the rarities fail to load', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    vi.mocked(getRarities).mockRejectedValue(new Error('boom'))
    const wrapper = await mountView()
    expect(wrapper.get('h2').text()).toBe('Brasier Ancestral')
  })
})
