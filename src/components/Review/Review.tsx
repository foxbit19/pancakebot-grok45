import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usePancake } from '../../context/usePancake'
import { LivePreview } from '../PancakeBuilder/LivePreview'
import { OrderTicket } from '../PancakeBuilder/OrderTicket'
import styles from './Review.module.css'

const STORAGE_KEY = 'pancakebot:saved-recipe'

export function Review() {
  const navigate = useNavigate()
  const { state, reset } = usePancake()
  const [saved, setSaved] = useState(false)

  const isEmpty = !state.base

  function handleSave() {
    const recipe = {
      savedAt: new Date().toISOString(),
      base: state.base,
      toppings: state.toppings,
      extras: state.extras,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipe))
    setSaved(true)
  }

  function handleStartOver() {
    reset()
    navigate('/builder')
  }

  if (isEmpty) {
    return (
      <div className={styles.review}>
        <div className={styles.empty}>
          <h1>Nothing to review yet</h1>
          <p>
            Pick a base in the <Link to="/builder">builder</Link> first.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.review}>
      <header className={styles.header}>
        <h1>Your pancake</h1>
        <p>Looks ready for the griddle. Save it or start a new stack.</p>
      </header>

      <div className={styles.previewWrap}>
        <LivePreview
          base={state.base}
          toppings={state.toppings}
          extras={state.extras}
        />
      </div>

      <OrderTicket
        base={state.base}
        toppings={state.toppings}
        extras={state.extras}
      />

      {saved && (
        <p className={styles.toast} role="status">
          Recipe saved on this device.
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={`${styles.btn} ${styles.btnAccent}`}
          onClick={handleSave}
        >
          Save recipe
        </button>
        <button
          type="button"
          className={styles.btn}
          onClick={handleStartOver}
        >
          Start over
        </button>
        <Link to="/builder" className={`${styles.btn} ${styles.btnPrimary}`}>
          Keep editing
        </Link>
      </div>
    </div>
  )
}
