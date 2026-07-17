import type { Base } from '../../data/bases'
import styles from './BaseSelector.module.css'

type Props = {
  bases: Base[]
  selectedId: string | null
  onSelect: (base: Base) => void
}

export function BaseSelector({ bases, selectedId, onSelect }: Props) {
  return (
    <div
      className={styles.grid}
      role="radiogroup"
      aria-label="Pancake base"
    >
      {bases.map((base) => {
        const selected = selectedId === base.id
        return (
          <button
            key={base.id}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${base.name} base. ${base.description}`}
            className={`${styles.card} ${selected ? styles.cardSelected : ''}`}
            onClick={() => onSelect(base)}
          >
            <span
              className={styles.swatch}
              style={{ background: base.color }}
              aria-hidden="true"
            />
            <span className={styles.name}>{base.name}</span>
            <span className={styles.desc}>{base.description}</span>
            <span className={styles.tags}>
              {base.dietary.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </span>
          </button>
        )
      })}
    </div>
  )
}
