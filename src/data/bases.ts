export type DietaryTag = 'vegan' | 'gluten-free' | 'nut-free'

export type Base = {
  id: string
  name: string
  description: string
  color: string
  dietary: DietaryTag[]
}

export const bases: Base[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Fluffy all-purpose batter, lightly golden.',
    color: '#E8C07A',
    dietary: ['nut-free'],
  },
  {
    id: 'buttermilk',
    name: 'Buttermilk',
    description: 'Tangy, tender crumb with a soft edge.',
    color: '#F0D9A8',
    dietary: ['nut-free'],
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    description: 'Cocoa-rich stack for dessert mornings.',
    color: '#6B3F2A',
    dietary: ['nut-free'],
  },
  {
    id: 'gluten-free',
    name: 'Gluten-Free',
    description: 'Rice & oat blend that still flips clean.',
    color: '#D4C4A0',
    dietary: ['gluten-free', 'nut-free'],
  },
  {
    id: 'vegan',
    name: 'Vegan',
    description: 'Plant milk and flax — no eggs, all fluff.',
    color: '#C9B896',
    dietary: ['vegan', 'nut-free'],
  },
]

export function getBaseById(id: string): Base | undefined {
  return bases.find((base) => base.id === id)
}
