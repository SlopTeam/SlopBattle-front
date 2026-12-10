import type { Rarity } from '@/constants/rarity'

/** Chance of getting a rarity when opening a booster */
export interface BoosterRate {
  rarity: Rarity
  /** Percentage, as set by the back (0 to 100) */
  rate: number
}

export interface Booster {
  id: number
  name: string
  /** Kind of booster, e.g. « Feu » */
  type: string
  /** In SlopCOIN */
  price: number
  imageUrl: string
  numberOfCards: number
  /** From the most common rarity to the rarest */
  rates: BoosterRate[]
}
