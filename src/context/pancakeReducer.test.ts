import { describe, expect, it } from 'vitest'
import { bases } from '../data/bases'
import { toppings, filterByDietary, getToppingById } from '../data/toppings'
import {
  createSurprisePancake,
  hasTopping,
  initialPancakeState,
  pancakeReducer,
} from './pancakeReducer'

describe('pancakeReducer', () => {
  it('sets a base', () => {
    const base = bases[0]!
    const next = pancakeReducer(initialPancakeState, {
      type: 'SET_BASE',
      base,
    })
    expect(next.base).toEqual(base)
  })

  it('adds and removes a topping via toggle', () => {
    const banana = getToppingById('banana')!
    const withBanana = pancakeReducer(initialPancakeState, {
      type: 'TOGGLE_TOPPING',
      topping: banana,
    })
    expect(withBanana.toppings).toHaveLength(1)
    expect(withBanana.toppings[0]?.id).toBe('banana')
    expect(hasTopping(withBanana, 'banana')).toBe(true)

    const without = pancakeReducer(withBanana, {
      type: 'TOGGLE_TOPPING',
      topping: banana,
    })
    expect(without.toppings).toHaveLength(0)
    expect(hasTopping(without, 'banana')).toBe(false)
  })

  it('routes dairy/extra toppings into extras', () => {
    const cream = getToppingById('whipped-cream')!
    const next = pancakeReducer(initialPancakeState, {
      type: 'TOGGLE_TOPPING',
      topping: cream,
    })
    expect(next.extras.map((e) => e.id)).toContain('whipped-cream')
    expect(next.toppings).toHaveLength(0)
  })

  it('does not duplicate on ADD_TOPPING', () => {
    const maple = getToppingById('maple')!
    const once = pancakeReducer(initialPancakeState, {
      type: 'ADD_TOPPING',
      topping: maple,
    })
    const twice = pancakeReducer(once, {
      type: 'ADD_TOPPING',
      topping: maple,
    })
    expect(twice.toppings).toHaveLength(1)
  })

  it('removes toppings by id from both lists', () => {
    const banana = getToppingById('banana')!
    const cream = getToppingById('whipped-cream')!
    let state = pancakeReducer(initialPancakeState, {
      type: 'ADD_TOPPING',
      topping: banana,
    })
    state = pancakeReducer(state, { type: 'ADD_TOPPING', topping: cream })
    state = pancakeReducer(state, {
      type: 'REMOVE_TOPPING',
      toppingId: 'banana',
    })
    expect(hasTopping(state, 'banana')).toBe(false)
    expect(hasTopping(state, 'whipped-cream')).toBe(true)
  })

  it('toggles dietary filters', () => {
    const withVegan = pancakeReducer(initialPancakeState, {
      type: 'TOGGLE_DIETARY',
      filter: 'vegan',
    })
    expect(withVegan.dietaryFilters).toEqual(['vegan'])
    const cleared = pancakeReducer(withVegan, {
      type: 'TOGGLE_DIETARY',
      filter: 'vegan',
    })
    expect(cleared.dietaryFilters).toEqual([])
  })

  it('resets selections but keeps dietary filters', () => {
    const base = bases[0]!
    let state = pancakeReducer(initialPancakeState, {
      type: 'TOGGLE_DIETARY',
      filter: 'nut-free',
    })
    state = pancakeReducer(state, { type: 'SET_BASE', base })
    state = pancakeReducer(state, {
      type: 'ADD_TOPPING',
      topping: getToppingById('maple')!,
    })
    const reset = pancakeReducer(state, { type: 'RESET' })
    expect(reset.base).toBeNull()
    expect(reset.toppings).toHaveLength(0)
    expect(reset.dietaryFilters).toEqual(['nut-free'])
  })

  it('applies a full surprise pancake', () => {
    const surprise = createSurprisePancake()
    const next = pancakeReducer(initialPancakeState, {
      type: 'SET_FULL_PANCAKE',
      payload: surprise,
    })
    expect(next.base).not.toBeNull()
    expect(next.toppings.length + next.extras.length).toBeGreaterThan(0)
  })
})

describe('filterByDietary', () => {
  it('returns all items when no filters are active', () => {
    expect(filterByDietary(toppings, [])).toHaveLength(toppings.length)
  })

  it('keeps only items matching every active filter', () => {
    const veganNutFree = filterByDietary(toppings, ['vegan', 'nut-free'])
    expect(veganNutFree.every((t) => t.dietary.includes('vegan'))).toBe(true)
    expect(veganNutFree.every((t) => t.dietary.includes('nut-free'))).toBe(true)
    expect(veganNutFree.some((t) => t.id === 'nutella')).toBe(false)
  })
})
