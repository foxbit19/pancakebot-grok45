import type { DietaryTag } from '../../data/bases'
import styles from './DietaryFilter.module.css'

const OPTIONS: { id: DietaryTag; label: string }[] = [
  { id: 'vegan', label: 'Vegan' },
  { id: 'gluten-free', label: 'Gluten-free' },
  { id: 'nut-free', label: 'Nut-free' },
]

type Props = {
  active: DietaryTag[]
  onToggle: (filter: DietaryTag) => void
}

export function DietaryFilter({ active, onToggle }: Props) {
  return (
    <div
      className={styles.filters}
      role="group"
      aria-label="Dietary filters"
    >
      <span className={styles.label}>Diet</span>
      {OPTIONS.map((option) => {
        const isActive = active.includes(option.id)
        return (
          <button
            key={option.id}
            type="button"
            className={`${styles.chip} ${isActive ? styles.chipActive : ''}`}
            aria-pressed={isActive}
            onClick={() => onToggle(option.id)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
