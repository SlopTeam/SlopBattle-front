import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import {
  getAvailableBoosters,
  getMyBoosterPity,
  openBooster,
  type ApiBooster,
} from '@/api/boosters'
import type { Card as ApiCard } from '@/api/cards'
import { ApiError } from '@/api/client'
import { getRarities } from '@/api/rarities'
import { useAuthStore } from '@/stores/auth'
import BoosterListView from '@/views/game/BoosterListView.vue'

vi.mock('@/api/boosters')
vi.mock('@/api/rarities')

// jsdom has no modal dialogs
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.open = true
}
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.open = false
  this.dispatchEvent(new Event('close'))
}

function apiCard(id: number, title: string): ApiCard {
  return {
    id: String(id),
    title,
    description: null,
    imageUrl: `/media/card-${id}.png`,
    rarity: { id: '2', name: 'Based', sortOrder: 2 },
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-10T10:00:00.000Z',
    categories: [],
    types: [],
  }
}

function apiBooster(id: number, name: string): ApiBooster {
  return {
    id: String(id),
    name,
    type: 'Feu',
    price: 250,
    imageUrl: `/media/${id}.png`,
    numberOfCards: 5,
    pityGoal: null,
    rarities: [
      { dropRate: 62, rarity: { id: '1', name: 'Mid', sortOrder: 1 } },
      { dropRate: 38, rarity: { id: '2', name: 'Based', sortOrder: 2 } },
    ],
  }
}

function setCoins(coins: number) {
  useAuthStore().user = {
    id: 1,
    email: 'joueur@example.test',
    username: 'joueur',
    avatarUrl: null,
    coins,
    createdAt: '2026-12-10',
  }
}

function buyButton(wrapper: Awaited<ReturnType<typeof mountView>>) {
  return wrapper.findAll('button').find((button) => button.text() === 'Acheter le booster')!
}

async function mountView() {
  const wrapper = mount(BoosterListView, { global: { stubs: { RouterLink: true } } })
  await flushPromises()
  return wrapper
}

describe('BoosterListView', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    setActivePinia(createPinia())
    vi.mocked(getMyBoosterPity).mockResolvedValue([])
    vi.mocked(getRarities).mockResolvedValue([
      { id: '1', name: 'Mid', sortOrder: 1 },
      { id: '2', name: 'Based', sortOrder: 2 },
    ])
  })

  it('shows a loading state, then the first booster', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    const wrapper = mount(BoosterListView, { global: { stubs: { RouterLink: true } } })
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

  it('shows the pity progress of the selected booster', async () => {
    vi.mocked(getAvailableBoosters).mockResolvedValue([
      { ...apiBooster(1, 'Brasier Ancestral'), pityGoal: 10 },
      { ...apiBooster(2, 'Abysses Gelées'), pityGoal: 3 },
      apiBooster(3, 'Sylve Émeraude'),
    ])
    vi.mocked(getMyBoosterPity).mockResolvedValue([
      { boosterId: '1', packsOpened: 4 },
      { boosterId: '2', packsOpened: 3 },
    ])
    const wrapper = await mountView()

    expect(wrapper.text()).toContain('Booster maxé tous les 10 boosters : 4 / 10 ouverts.')
    await wrapper.get('[aria-label="Booster suivant"]').trigger('click')
    expect(wrapper.text()).toContain('Votre prochain booster est maxé.')
    await wrapper.get('[aria-label="Booster suivant"]').trigger('click')
    expect(wrapper.find('.booster-list__pity').exists()).toBe(false)
  })

  it('disables the purchase when the balance is below the price', async () => {
    setCoins(100)
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    const wrapper = await mountView()

    expect(buyButton(wrapper).attributes('disabled')).toBeDefined()
    expect(wrapper.text()).toContain('Solde insuffisant : vous avez 100 SlopCOIN.')
  })

  it('opens the booster, shows the cards obtained and reloads the balance', async () => {
    setCoins(300)
    const auth = useAuthStore()
    const refresh = vi.spyOn(auth, 'refreshProfile').mockResolvedValue()
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    let resolve!: (draw: { seed: string; cards: ApiCard[] }) => void
    vi.mocked(openBooster).mockReturnValue(new Promise((r) => (resolve = r)))
    const wrapper = await mountView()

    await buyButton(wrapper).trigger('click')
    // A second click while the purchase runs does nothing
    expect(buyButton(wrapper).attributes('disabled')).toBeDefined()
    await buyButton(wrapper).trigger('click')
    expect(openBooster).toHaveBeenCalledTimes(1)
    expect(openBooster).toHaveBeenCalledWith('1')

    resolve({ seed: 'a1b2c3', cards: [apiCard(5, 'Tung'), apiCard(7, 'Dawg')] })
    await flushPromises()

    const dialog = wrapper.get('dialog')
    expect(dialog.element.open).toBe(true)
    expect(dialog.text()).toContain('Cartes obtenues')
    expect(dialog.text()).toContain('Tung')
    expect(dialog.text()).toContain('Dawg')
    expect(dialog.text()).toContain('Tirage n° a1b2c3')
    // The pity moved with this pack
    expect(getMyBoosterPity).toHaveBeenCalledTimes(2)
    expect(refresh).toHaveBeenCalled()
    expect(buyButton(wrapper).attributes('disabled')).toBeUndefined()
  })

  it.each([
    ['Not enough coins', "Vous n'avez pas assez de SlopCOIN pour ce booster."],
    ['This booster is not available', "Ce booster n'est plus disponible."],
    ['Something unexpected', 'Une erreur est survenue, réessayez.'],
  ])('explains a refused purchase (%s)', async (backMessage, shown) => {
    setCoins(300)
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    vi.mocked(openBooster).mockRejectedValue(
      new ApiError(backMessage, { code: 'BAD_REQUEST', status: 400 }),
    )
    const wrapper = await mountView()

    await buyButton(wrapper).trigger('click')
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toBe(shown)
    expect(wrapper.get('dialog').element.open).toBe(false)
  })

  it('shows a network error as is', async () => {
    setCoins(300)
    vi.mocked(getAvailableBoosters).mockResolvedValue([apiBooster(1, 'Brasier Ancestral')])
    vi.mocked(openBooster).mockRejectedValue(
      new ApiError('Impossible de joindre le serveur. Réessayez dans un instant.'),
    )
    const wrapper = await mountView()

    await buyButton(wrapper).trigger('click')
    await flushPromises()

    expect(wrapper.get('[role="alert"]').text()).toBe(
      'Impossible de joindre le serveur. Réessayez dans un instant.',
    )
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
