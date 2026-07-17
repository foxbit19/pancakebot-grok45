import { useEffect, useMemo, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { bases } from '../../data/bases'
import { filterByDietary, toppings } from '../../data/toppings'
import { usePancake } from '../../context/usePancake'
import { AgentChat } from '../AgentChat/AgentChat'
import { BaseSelector } from './BaseSelector'
import { DietaryFilter } from './DietaryFilter'
import { LivePreview } from './LivePreview'
import { OrderTicket } from './OrderTicket'
import { ToppingGrid } from './ToppingGrid'
import styles from './PancakeBuilder.module.css'

export function PancakeBuilder() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const surpriseHandled = useRef(false)
  const {
    state,
    setBase,
    toggleTopping,
    removeTopping,
    toggleDietary,
    surpriseMe,
    reset,
  } = usePancake()

  const filteredBases = useMemo(
    () => filterByDietary(bases, state.dietaryFilters),
    [state.dietaryFilters],
  )
  const filteredToppings = useMemo(
    () => filterByDietary(toppings, state.dietaryFilters),
    [state.dietaryFilters],
  )

  const selectedIds = useMemo(
    () =>
      new Set([
        ...state.toppings.map((t) => t.id),
        ...state.extras.map((e) => e.id),
      ]),
    [state.toppings, state.extras],
  )

  useEffect(() => {
    if (params.get('surprise') !== '1' || surpriseHandled.current) return
    surpriseHandled.current = true
    surpriseMe()
    setParams({}, { replace: true })
  }, [params, setParams, surpriseMe])

  return (
    <div className={styles.builder}>
      <div className={styles.workspace}>
        <div className={styles.toolbar}>
          <div className={styles.titleBlock}>
            <h1>Build your pancake</h1>
            <p>Pick a base, stack toppings, or let PancakeBot suggest.</p>
          </div>
          <div className={styles.actions}>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnAccent}`}
              onClick={() => surpriseMe()}
            >
              Surprise me
            </button>
            <button type="button" className={styles.btn} onClick={() => reset()}>
              Clear
            </button>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnPrimary}`}
              disabled={!state.base}
              onClick={() => navigate('/review')}
            >
              Review
            </button>
          </div>
        </div>

        <DietaryFilter
          active={state.dietaryFilters}
          onToggle={toggleDietary}
        />

        <div className={styles.panels}>
          <div className={styles.selectCol}>
            <section className={styles.section} aria-labelledby="base-heading">
              <h2 id="base-heading" className={styles.sectionTitle}>
                Base
              </h2>
              <BaseSelector
                bases={filteredBases}
                selectedId={state.base?.id ?? null}
                onSelect={setBase}
              />
            </section>

            <section
              className={styles.section}
              aria-labelledby="toppings-heading"
            >
              <h2 id="toppings-heading" className={styles.sectionTitle}>
                Toppings &amp; extras
              </h2>
              <ToppingGrid
                toppings={filteredToppings}
                selectedIds={selectedIds}
                onToggle={toggleTopping}
              />
            </section>
          </div>

          <div className={styles.previewCol}>
            <LivePreview
              base={state.base}
              toppings={state.toppings}
              extras={state.extras}
            />
            <OrderTicket
              base={state.base}
              toppings={state.toppings}
              extras={state.extras}
              onRemove={removeTopping}
              onClearBase={() => setBase(null)}
            />
          </div>
        </div>
      </div>

      <aside className={styles.chatDock}>
        <AgentChat />
      </aside>
    </div>
  )
}
