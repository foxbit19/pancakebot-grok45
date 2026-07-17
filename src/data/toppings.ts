import type { DietaryTag } from './bases'

export type ToppingCategory = 'fruit' | 'syrup' | 'nuts' | 'dairy' | 'sweet' | 'extra'

export type Topping = {
  id: string
  name: string
  description: string
  category: ToppingCategory
  emoji: string
  color: string
  dietary: DietaryTag[]
  pairsWith?: string[]
}

export const toppings: Topping[] = [
  {
    id: 'banana',
    name: 'Banana',
    description: 'Fresh sliced banana.',
    category: 'fruit',
    emoji: '🍌',
    color: '#F5D76E',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    pairsWith: ['nutella', 'walnut', 'maple'],
  },
  {
    id: 'berries',
    name: 'Mixed Berries',
    description: 'Strawberry, blueberry, raspberry.',
    category: 'fruit',
    emoji: '🫐',
    color: '#6B4C9A',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    pairsWith: ['whipped-cream', 'maple', 'lemon-zest'],
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    description: 'Ripe strawberry slices.',
    category: 'fruit',
    emoji: '🍓',
    color: '#E85A6B',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    pairsWith: ['whipped-cream', 'chocolate-chips'],
  },
  {
    id: 'maple',
    name: 'Maple Syrup',
    description: 'Warm amber maple drizzle.',
    category: 'syrup',
    emoji: '🍁',
    color: '#C45C26',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
  },
  {
    id: 'honey',
    name: 'Honey',
    description: 'Floral local honey.',
    category: 'syrup',
    emoji: '🍯',
    color: '#E8A838',
    dietary: ['gluten-free', 'nut-free'],
  },
  {
    id: 'chocolate-syrup',
    name: 'Chocolate Syrup',
    description: 'Rich cocoa pour.',
    category: 'syrup',
    emoji: '🍫',
    color: '#4A2C1A',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    pairsWith: ['banana', 'whipped-cream'],
  },
  {
    id: 'walnut',
    name: 'Walnuts',
    description: 'Toasted walnut pieces.',
    category: 'nuts',
    emoji: '🥜',
    color: '#8B6914',
    dietary: ['vegan', 'gluten-free'],
    pairsWith: ['maple', 'banana'],
  },
  {
    id: 'almond',
    name: 'Sliced Almonds',
    description: 'Lightly toasted almond slivers.',
    category: 'nuts',
    emoji: '🌰',
    color: '#D4B896',
    dietary: ['vegan', 'gluten-free'],
  },
  {
    id: 'whipped-cream',
    name: 'Whipped Cream',
    description: 'Cloud of soft peaks.',
    category: 'dairy',
    emoji: '☁️',
    color: '#FFF8F0',
    dietary: ['gluten-free', 'nut-free'],
    pairsWith: ['berries', 'strawberry', 'chocolate-chips'],
  },
  {
    id: 'chocolate-chips',
    name: 'Chocolate Chips',
    description: 'Semi-sweet melting chips.',
    category: 'sweet',
    emoji: '🍪',
    color: '#3D2314',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
  },
  {
    id: 'nutella',
    name: 'Nutella',
    description: 'Hazelnut chocolate spread.',
    category: 'sweet',
    emoji: '🫙',
    color: '#5C3A21',
    dietary: ['gluten-free'],
    pairsWith: ['banana', 'strawberry'],
  },
  {
    id: 'coconut',
    name: 'Toasted Coconut',
    description: 'Crispy coconut flakes.',
    category: 'extra',
    emoji: '🥥',
    color: '#F5E6D3',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
  },
  {
    id: 'lemon-zest',
    name: 'Lemon Zest',
    description: 'Bright citrus finish.',
    category: 'extra',
    emoji: '🍋',
    color: '#F5E05A',
    dietary: ['vegan', 'gluten-free', 'nut-free'],
    pairsWith: ['berries', 'honey'],
  },
  {
    id: 'butter',
    name: 'Butter Pat',
    description: 'Melting salted butter.',
    category: 'dairy',
    emoji: '🧈',
    color: '#F5D76E',
    dietary: ['gluten-free', 'nut-free'],
    pairsWith: ['maple'],
  },
]

export const extras = toppings.filter(
  (t) => t.category === 'extra' || t.category === 'dairy',
)

export function getToppingById(id: string): Topping | undefined {
  return toppings.find((topping) => topping.id === id)
}

export function filterByDietary<T extends { dietary: DietaryTag[] }>(
  items: T[],
  filters: DietaryTag[],
): T[] {
  if (filters.length === 0) return items
  return items.filter((item) =>
    filters.every((filter) => item.dietary.includes(filter)),
  )
}
