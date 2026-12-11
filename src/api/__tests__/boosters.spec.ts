import { describe, expect, it, vi } from 'vitest'
import { getAvailableBoosters, getMyBoosterPity, openBooster } from '@/api/boosters'

const { gql } = vi.hoisted(() => ({ gql: vi.fn<() => Promise<unknown>>() }))

vi.mock('@/api/client', () => ({ gql }))

describe('getAvailableBoosters', () => {
  it('returns the boosters a player can buy', async () => {
    const boosters = [
      {
        id: '1',
        name: 'Saison 1',
        type: 'Feu',
        price: 250,
        imageUrl: '/media/1.png',
        numberOfCards: 5,
        pityGoal: 10,
        rarities: [{ dropRate: 62, rarity: { id: '1', name: 'Mid', sortOrder: 1 } }],
      },
    ]
    gql.mockResolvedValueOnce({ availableBoosters: boosters })
    await expect(getAvailableBoosters()).resolves.toEqual(boosters)
  })
})

describe('openBooster', () => {
  it('sends the booster id and returns the draw', async () => {
    const draw = { seed: 'a1b2c3', cards: [{ id: '5', title: 'Tung' }] }
    gql.mockResolvedValueOnce({ openBooster: draw })
    await expect(openBooster('1')).resolves.toEqual(draw)
    expect(gql).toHaveBeenLastCalledWith(expect.stringContaining('mutation OpenBooster'), {
      boosterId: '1',
    })
  })
})

describe('getMyBoosterPity', () => {
  it('returns the pity progress per booster', async () => {
    const rows = [{ boosterId: '1', packsOpened: 3 }]
    gql.mockResolvedValueOnce({ myBoosterPity: rows })
    await expect(getMyBoosterPity()).resolves.toEqual(rows)
  })
})
