import { describe, expect, it, vi } from 'vitest'
import { getAvailableBoosters } from '@/api/boosters'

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
        rarities: [{ dropRate: 62, rarity: { id: '1', name: 'Mid', sortOrder: 1 } }],
      },
    ]
    gql.mockResolvedValueOnce({ availableBoosters: boosters })
    await expect(getAvailableBoosters()).resolves.toEqual(boosters)
  })
})
