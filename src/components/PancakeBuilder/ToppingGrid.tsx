import type { Topping } from '../../data/toppings'
import { ToppingCard } from './ToppingCard'
import gridStyles from './ToppingCard.module.css'

type Props = {
  toppings: Topping[]
  selectedIds: Set<string>
  onToggle: (topping: Topping) => void
}

export function ToppingGrid({ toppings, selectedIds, onToggle }: Props) {
  if (toppings.length === 0) {
    return (
      <p role="status">No toppings match your dietary filters.</p>
    )
  }

  return (
    <div
      className={gridStyles.grid}
      role="group"
      aria-label="Toppings"
    >
      {toppings.map((topping) => (
        <ToppingCard
          key={topping.id}
          topping={topping}
          selected={selectedIds.has(topping.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
