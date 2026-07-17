import { useEffect, useId, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getAgentResponse,
  resolveActionPayload,
  type AgentAction,
  type AgentResponse,
} from '../../agent/getAgentResponse'
import { usePancake } from '../../context/usePancake'
import styles from './AgentChat.module.css'

type ChatMessage = {
  id: string
  role: 'agent' | 'user'
  text: string
  actions?: AgentAction[]
}

type Props = {
  onSurpriseApplied?: () => void
}

let messageCounter = 0
function nextId() {
  messageCounter += 1
  return `msg-${messageCounter}`
}

export function AgentChat({ onSurpriseApplied }: Props) {
  const { state, addTopping, setBase, surpriseMe } = usePancake()
  const navigate = useNavigate()
  const listRef = useRef<HTMLDivElement>(null)
  const inputId = useId()
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const greeted = useRef(false)

  useEffect(() => {
    if (greeted.current) return
    greeted.current = true
    let cancelled = false
    void (async () => {
      setBusy(true)
      const res = await getAgentResponse(state, 'hello')
      if (!cancelled) {
        pushAgent(res)
        setBusy(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [state])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, busy])

  function pushAgent(res: AgentResponse) {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        role: 'agent',
        text: res.message,
        actions: res.actions,
      },
    ])
  }

  async function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed || busy) return
    setInput('')
    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', text: trimmed },
    ])
    setBusy(true)
    const res = await getAgentResponse(state, trimmed)
    pushAgent(res)
    setBusy(false)
  }

  function handleAction(action: AgentAction) {
    const resolved = resolveActionPayload(action)
    if (resolved.base) {
      setBase(resolved.base)
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'agent',
          text: `Switched to ${resolved.base!.name}. Looking good.`,
        },
      ])
    }
    if (resolved.topping) {
      addTopping(resolved.topping)
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'agent',
          text: `Added ${resolved.topping!.name} to your stack.`,
        },
      ])
    }
    if (resolved.surprise) {
      const surprise = surpriseMe()
      onSurpriseApplied?.()
      const toppingNames = [
        ...surprise.toppings.map((t) => t.name),
        ...surprise.extras.map((e) => e.name),
      ].join(', ')
      setMessages((prev) => [
        ...prev,
        {
          id: nextId(),
          role: 'agent',
          text: `Surprise stack: ${surprise.base?.name ?? 'mystery'} base with ${toppingNames || 'a light finish'}. Tweak anything you like.`,
          actions: [{ label: 'Review pancake', kind: 'navigate-review' }],
        },
      ])
    }
    if (resolved.navigateReview) {
      navigate('/review')
    }
  }

  return (
    <section className={styles.panel} aria-label="PancakeBot chat">
      <div className={styles.header}>
        <div className={styles.avatar} aria-hidden="true" />
        <div className={styles.headerText}>
          <h2>PancakeBot</h2>
          <p>Suggestions &amp; quick adds</p>
        </div>
      </div>

      <div className={styles.messages} ref={listRef} role="log" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`${styles.bubble} ${msg.role === 'agent' ? styles.agent : styles.user}`}
          >
            <p>{msg.text}</p>
            {msg.actions && msg.actions.length > 0 && (
              <div className={styles.actions}>
                {msg.actions.map((action) => (
                  <button
                    key={`${msg.id}-${action.label}`}
                    type="button"
                    className={styles.chip}
                    onClick={() => handleAction(action)}
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {busy && (
          <p className={styles.typing} aria-hidden="true">
            PancakeBot is thinking…
          </p>
        )}
      </div>

      <form
        className={styles.composer}
        onSubmit={(e) => {
          e.preventDefault()
          void send(input)
        }}
      >
        <label htmlFor={inputId} className="visually-hidden">
          Message PancakeBot
        </label>
        <input
          id={inputId}
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for ideas…"
          autoComplete="off"
          disabled={busy}
        />
        <button
          type="submit"
          className={styles.send}
          disabled={busy || !input.trim()}
        >
          Send
        </button>
      </form>
    </section>
  )
}
