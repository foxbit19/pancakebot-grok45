import { createContext, type Dispatch } from 'react'
import type { Base, DietaryTag } from '../data/bases'
import type { Topping } from '../data/toppings'
import type { PancakeAction, PancakeState } from './pancakeReducer'

export type PancakeContextValue = {
  state: PancakeState
  dispatch: Dispatch<PancakeAction>
  setBase: (base: Base | null) => void
  toggleTopping: (topping: Topping) => void
  addTopping: (topping: Topping) => void
  removeTopping: (toppingId: string) => void
  toggleDietary: (filter: DietaryTag) => void
  surpriseMe: () => PancakeState
  reset: () => void
  applySuggestion: (
    payload: Partial<Pick<PancakeState, 'base' | 'toppings' | 'extras'>>,
  ) => void
}

export const PancakeContext = createContext<PancakeContextValue | null>(null)
