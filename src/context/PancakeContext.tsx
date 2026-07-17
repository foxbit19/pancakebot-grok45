import { useMemo, useReducer, type ReactNode } from 'react'
import {
  createSurprisePancake,
  initialPancakeState,
  pancakeReducer,
} from './pancakeReducer'
import { PancakeContext, type PancakeContextValue } from './pancakeContextInstance'

export function PancakeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(pancakeReducer, initialPancakeState)

  const value = useMemo<PancakeContextValue>(
    () => ({
      state,
      dispatch,
      setBase: (base) => dispatch({ type: 'SET_BASE', base }),
      toggleTopping: (topping) => dispatch({ type: 'TOGGLE_TOPPING', topping }),
      addTopping: (topping) => dispatch({ type: 'ADD_TOPPING', topping }),
      removeTopping: (toppingId) =>
        dispatch({ type: 'REMOVE_TOPPING', toppingId }),
      toggleDietary: (filter) => dispatch({ type: 'TOGGLE_DIETARY', filter }),
      surpriseMe: () => {
        const surprise = createSurprisePancake(state.dietaryFilters)
        dispatch({ type: 'SET_FULL_PANCAKE', payload: surprise })
        return surprise
      },
      reset: () => dispatch({ type: 'RESET' }),
      applySuggestion: (payload) =>
        dispatch({ type: 'APPLY_SUGGESTION', payload }),
    }),
    [state],
  )

  return (
    <PancakeContext.Provider value={value}>{children}</PancakeContext.Provider>
  )
}
