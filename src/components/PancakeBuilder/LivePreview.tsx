import type { Base } from '../../data/bases'
import type { Topping } from '../../data/toppings'
import styles from './LivePreview.module.css'

type Props = {
  base: Base | null
  toppings: Topping[]
  extras: Topping[]
}

export function LivePreview({ base, toppings, extras }: Props) {
  const layers = [...toppings, ...extras]
  const isEmpty = !base && layers.length === 0

  return (
    <div
      className={styles.preview}
      role="img"
      aria-label={
        isEmpty
          ? 'Empty pancake preview. Select a base to begin.'
          : `Pancake preview with ${base?.name ?? 'no'} base${
              layers.length
                ? ` and ${layers.map((l) => l.name).join(', ')}`
                : ''
            }`
      }
    >
      <span className={styles.label}>Live preview</span>
      {isEmpty ? (
        <p className={styles.empty}>Your stack appears here as you build.</p>
      ) : (
        <>
          <div className={styles.stack}>
            {layers.map((layer, index) => (
              <div
                key={`${layer.id}-${index}`}
                className={`${styles.layer} ${styles.toppingLayer}`}
                style={{
                  background: layer.color,
                  width: `${72 - index * 2}%`,
                  zIndex: index + 2,
                }}
                aria-hidden="true"
              >
                {layer.emoji}
              </div>
            ))}
            {base && (
              <>
                <div
                  className={`${styles.layer} ${styles.baseLayer}`}
                  style={{ background: base.color, width: '82%' }}
                  aria-hidden="true"
                />
                <div
                  className={`${styles.layer} ${styles.baseLayer}`}
                  style={{ background: base.color }}
                  aria-hidden="true"
                />
                <div
                  className={`${styles.layer} ${styles.baseLayer}`}
                  style={{
                    background: base.color,
                    width: '94%',
                    filter: 'brightness(0.95)',
                  }}
                  aria-hidden="true"
                />
              </>
            )}
          </div>
          <div className={styles.plate} aria-hidden="true" />
        </>
      )}
    </div>
  )
}
