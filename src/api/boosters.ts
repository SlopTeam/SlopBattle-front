import { gql } from '@/api/client'
import type { GetAvailableBoostersQuery } from '@/api/generated/graphql'

/** Booster as returned by the back (BoosterEntity of SlopBattle-back) */
export type ApiBooster = GetAvailableBoostersQuery['availableBoosters'][number]

/** Boosters a player can buy today: the back keeps the active ones inside their availability window */
export const getAvailableBoosters = () =>
  gql<GetAvailableBoostersQuery>(/* GraphQL */ `
    query GetAvailableBoosters {
      availableBoosters {
        id
        name
        type
        price
        imageUrl
        numberOfCards
        rarities {
          dropRate
          rarity {
            id
            name
            sortOrder
          }
        }
      }
    }
  `).then((d) => d.availableBoosters)
