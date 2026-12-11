import { CARD_FIELDS } from '@/api/cards'
import { gql } from '@/api/client'
import type {
  GetAvailableBoostersQuery,
  GetMyBoosterPityQuery,
  OpenBoosterMutation,
  OpenBoosterMutationVariables,
} from '@/api/generated/graphql'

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
        pityGoal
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

/**
 * Buys and opens a booster: the back debits the coins, draws the cards and adds them to the
 * collection. `seed` identifies the draw (the back can replay it).
 */
export const openBooster = (boosterId: string) =>
  gql<OpenBoosterMutation>(
    /* GraphQL */ `
      ${CARD_FIELDS}
      mutation OpenBooster($boosterId: ID!) {
        openBooster(boosterId: $boosterId) {
          seed
          cards {
            ...CardFields
          }
        }
      }
    `,
    { boosterId } satisfies OpenBoosterMutationVariables,
  ).then((d) => d.openBooster)

/** The player's pity progress per booster; a booster missing from the list is at 0 */
export const getMyBoosterPity = () =>
  gql<GetMyBoosterPityQuery>(/* GraphQL */ `
    query GetMyBoosterPity {
      myBoosterPity {
        boosterId
        packsOpened
      }
    }
  `).then((d) => d.myBoosterPity)
