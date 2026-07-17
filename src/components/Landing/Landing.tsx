import { Link } from 'react-router-dom'
import styles from './Landing.module.css'

export function Landing() {
  return (
    <div className={styles.landing}>
      <section className={styles.hero} aria-labelledby="pancakebot-brand">
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.stack}>
            <div className={styles.pancake} />
            <div className={styles.pancake} />
            <div className={styles.pancake} />
            <div className={styles.syrup} />
            <div className={styles.berry} />
            <div className={styles.berry} />
            <div className={styles.berry} />
          </div>
        </div>
        <div className={styles.content}>
          <h1 id="pancakebot-brand" className={styles.brand}>
            PancakeBot
          </h1>
          <p className={styles.headline}>
            Your AI short-order cook for custom stacks.
          </p>
          <p className={styles.support}>
            Chat through bases, toppings, and extras — watch the stack build as
            you go.
          </p>
          <div className={styles.ctaRow}>
            <Link to="/builder" className={styles.cta}>
              Start Building
            </Link>
            <Link to="/builder?surprise=1" className={`${styles.cta} ${styles.ctaGhost}`}>
              Surprise me
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
