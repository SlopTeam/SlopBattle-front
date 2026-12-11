import { CARD_FIELDS } from '@/api/cards'
import { gql } from '@/api/client'
import type { GetMyCollectionQuery } from '@/api/generated/graphql'

/** Card owned by the player, with its number of copies */
export type ApiCollectionCard = GetMyCollectionQuery['myCardCollection']['cards'][number]

/** Cards owned by the logged-in player (token required) */
export const getMyCollection = () =>
  gql<GetMyCollectionQuery>(/* GraphQL */ `
    ${CARD_FIELDS}
    query GetMyCollection {
      myCardCollection {
        cards {
          quantity
          card {
            ...CardFields
          }
        }
      }
    }
  `).then((d) => d.myCardCollection.cards)
