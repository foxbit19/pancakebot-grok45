import type { Topping } from '../../data/toppings'
import styles from './ToppingCard.module.css'

type Props = {
  topping: Topping
  selected: boolean
  onToggle: (topping: Topping) => void
}

export function ToppingCard({ topping, selected, onToggle }: Props) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      aria-label={`${topping.name}. ${topping.description}${selected ? ' Selected.' : ''}`}
      className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
      onClick={() => onToggle(topping)}
    >
      {selected && (
        <span className={styles.check} aria-hidden="true">
          ✓
        </span>
      )}
      <span
        className={styles.icon}
        style={{ background: topping.color }}
        aria-hidden="true"
      >
        {topping.emoji}
      </span>
      <span className={styles.name}>{topping.name}</span>
    </button>
  )
}
