import type { Base } from '../../data/bases'
import type { Topping } from '../../data/toppings'
import styles from './OrderTicket.module.css'

type Props = {
  base: Base | null
  toppings: Topping[]
  extras: Topping[]
  onRemove?: (id: string) => void
  onClearBase?: () => void
}

export function OrderTicket({
  base,
  toppings,
  extras,
  onRemove,
  onClearBase,
}: Props) {
  const isEmpty = !base && toppings.length === 0 && extras.length === 0
  const count = (base ? 1 : 0) + toppings.length + extras.length

  return (
    <aside className={styles.ticket} aria-label="Order summary">
      <div className={styles.header}>
        <h2 className={styles.title}>Order ticket</h2>
        <span className={styles.badge}>{count} items</span>
      </div>

      {isEmpty ? (
        <p className={styles.empty}>Nothing on the ticket yet.</p>
      ) : (
        <ul className={styles.list}>
          {base && (
            <li className={styles.row}>
              <span className={styles.rowLabel}>
                <span aria-hidden="true">🥞</span>
                {base.name}
              </span>
              <span className={styles.kind}>Base</span>
              {onClearBase && (
                <button
                  type="button"
                  className={styles.remove}
                  onClick={onClearBase}
                  aria-label={`Remove ${base.name} base`}
                >
                  Remove
                </button>
              )}
            </li>
          )}
          {toppings.map((topping) => (
            <li key={topping.id} className={styles.row}>
              <span className={styles.rowLabel}>
                <span aria-hidden="true">{topping.emoji}</span>
                {topping.name}
              </span>
              <span className={styles.kind}>{topping.category}</span>
              {onRemove && (
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => onRemove(topping.id)}
                  aria-label={`Remove ${topping.name}`}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
          {extras.map((extra) => (
            <li key={extra.id} className={styles.row}>
              <span className={styles.rowLabel}>
                <span aria-hidden="true">{extra.emoji}</span>
                {extra.name}
              </span>
              <span className={styles.kind}>Extra</span>
              {onRemove && (
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => onRemove(extra.id)}
                  aria-label={`Remove ${extra.name}`}
                >
                  Remove
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className={styles.footer}>Ticket updates as you chat or tap.</p>
    </aside>
  )
}
