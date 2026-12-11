import { describe, expect, it, vi } from 'vitest'
import { getMyCollection } from '@/api/collection'

const { gql } = vi.hoisted(() => ({ gql: vi.fn<() => Promise<unknown>>() }))

vi.mock('@/api/client', () => ({ gql }))

describe('getMyCollection', () => {
  it('returns the owned cards with their copy count', async () => {
    const cards = [{ quantity: 2, card: { id: '5', title: 'Tung' } }]
    gql.mockResolvedValueOnce({ myCardCollection: { cards } })
    await expect(getMyCollection()).resolves.toEqual(cards)
  })
})
