import type { Base, DietaryTag } from '../data/bases'
import type { Topping } from '../data/toppings'
import { bases } from '../data/bases'
import { toppings } from '../data/toppings'

export type PancakeState = {
  base: Base | null
  toppings: Topping[]
  extras: Topping[]
  dietaryFilters: DietaryTag[]
}

export type PancakeAction =
  | { type: 'SET_BASE'; base: Base | null }
  | { type: 'TOGGLE_TOPPING'; topping: Topping }
  | { type: 'ADD_TOPPING'; topping: Topping }
  | { type: 'REMOVE_TOPPING'; toppingId: string }
  | { type: 'TOGGLE_EXTRA'; extra: Topping }
  | { type: 'TOGGLE_DIETARY'; filter: DietaryTag }
  | { type: 'APPLY_SUGGESTION'; payload: Partial<Pick<PancakeState, 'base' | 'toppings' | 'extras'>> }
  | { type: 'SET_FULL_PANCAKE'; payload: PancakeState }
  | { type: 'RESET' }

export const initialPancakeState: PancakeState = {
  base: null,
  toppings: [],
  extras: [],
  dietaryFilters: [],
}

function isExtra(topping: Topping): boolean {
  return topping.category === 'extra' || topping.category === 'dairy'
}

export function pancakeReducer(
  state: PancakeState,
  action: PancakeAction,
): PancakeState {
  switch (action.type) {
    case 'SET_BASE':
      return { ...state, base: action.base }

    case 'TOGGLE_TOPPING': {
      if (isExtra(action.topping)) {
        return pancakeReducer(state, {
          type: 'TOGGLE_EXTRA',
          extra: action.topping,
        })
      }
      const exists = state.toppings.some((t) => t.id === action.topping.id)
      return {
        ...state,
        toppings: exists
          ? state.toppings.filter((t) => t.id !== action.topping.id)
          : [...state.toppings, action.topping],
      }
    }

    case 'ADD_TOPPING': {
      if (isExtra(action.topping)) {
        if (state.extras.some((e) => e.id === action.topping.id)) return state
        return { ...state, extras: [...state.extras, action.topping] }
      }
      if (state.toppings.some((t) => t.id === action.topping.id)) return state
      return { ...state, toppings: [...state.toppings, action.topping] }
    }

    case 'REMOVE_TOPPING': {
      return {
        ...state,
        toppings: state.toppings.filter((t) => t.id !== action.toppingId),
        extras: state.extras.filter((e) => e.id !== action.toppingId),
      }
    }

    case 'TOGGLE_EXTRA': {
      const exists = state.extras.some((e) => e.id === action.extra.id)
      return {
        ...state,
        extras: exists
          ? state.extras.filter((e) => e.id !== action.extra.id)
          : [...state.extras, action.extra],
      }
    }

    case 'TOGGLE_DIETARY': {
      const has = state.dietaryFilters.includes(action.filter)
      return {
        ...state,
        dietaryFilters: has
          ? state.dietaryFilters.filter((f) => f !== action.filter)
          : [...state.dietaryFilters, action.filter],
      }
    }

    case 'APPLY_SUGGESTION': {
      return {
        ...state,
        base: action.payload.base !== undefined ? action.payload.base : state.base,
        toppings: action.payload.toppings ?? state.toppings,
        extras: action.payload.extras ?? state.extras,
      }
    }

    case 'SET_FULL_PANCAKE':
      return { ...action.payload, dietaryFilters: state.dietaryFilters }

    case 'RESET':
      return { ...initialPancakeState, dietaryFilters: state.dietaryFilters }

    default:
      return state
  }
}

export function hasTopping(state: PancakeState, toppingId: string): boolean {
  return (
    state.toppings.some((t) => t.id === toppingId) ||
    state.extras.some((e) => e.id === toppingId)
  )
}

export function createSurprisePancake(
  dietaryFilters: DietaryTag[] = [],
): PancakeState {
  const eligibleBases = bases.filter((base) =>
    dietaryFilters.every((f) => base.dietary.includes(f)),
  )
  const eligibleToppings = toppings.filter((topping) =>
    dietaryFilters.every((f) => topping.dietary.includes(f)),
  )

  const basePool = eligibleBases.length > 0 ? eligibleBases : bases
  const toppingPool = eligibleToppings.length > 0 ? eligibleToppings : toppings

  const base = basePool[Math.floor(Math.random() * basePool.length)] ?? null
  const shuffled = [...toppingPool].sort(() => Math.random() - 0.5)
  const pickCount = Math.min(3 + Math.floor(Math.random() * 2), shuffled.length)
  const picked = shuffled.slice(0, pickCount)

  return {
    base,
    toppings: picked.filter((t) => !isExtra(t)),
    extras: picked.filter((t) => isExtra(t)),
    dietaryFilters,
  }
}
