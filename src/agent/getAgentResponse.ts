import type { PancakeState } from '../context/pancakeReducer'
import { getToppingById, toppings } from '../data/toppings'
import { bases } from '../data/bases'
import type { Topping } from '../data/toppings'
import type { Base } from '../data/bases'

export type AgentAction = {
  label: string
  kind: 'add-topping' | 'set-base' | 'surprise' | 'navigate-review'
  toppingId?: string
  baseId?: string
}

export type AgentResponse = {
  message: string
  actions?: AgentAction[]
}

/**
 * Placeholder agent. Swap the body for a real LLM API call later —
 * keep the same (pancakeState, userMessage) => Promise<AgentResponse> shape.
 */
export async function getAgentResponse(
  pancakeState: PancakeState,
  userMessage: string,
): Promise<AgentResponse> {
  // Simulate network latency for a more conversational feel
  await new Promise((resolve) => setTimeout(resolve, 350))

  const msg = userMessage.trim().toLowerCase()
  const selectedIds = new Set([
    ...pancakeState.toppings.map((t) => t.id),
    ...pancakeState.extras.map((e) => e.id),
  ])

  if (!msg || msg === 'hello' || msg === 'hi' || msg === 'hey') {
    return greeting(pancakeState)
  }

  if (/surprise|random|mystery|whatever/.test(msg)) {
    return {
      message:
        'Say the word and I’ll build a full stack for you — base, toppings, the works.',
      actions: [{ label: 'Surprise me', kind: 'surprise' }],
    }
  }

  if (/vegan/.test(msg)) {
    const veganBase = bases.find((b) => b.id === 'vegan')
    return {
      message:
        'Going plant-based? Start with the vegan batter, then stick to fruit, maple, and coconut.',
      actions: veganBase
        ? [{ label: 'Use vegan base', kind: 'set-base', baseId: veganBase.id }]
        : undefined,
    }
  }

  if (/gluten/.test(msg)) {
    return {
      message:
        'I’ve got a gluten-free base ready. Pair it with berries and maple — no flour drama.',
      actions: [
        { label: 'Gluten-free base', kind: 'set-base', baseId: 'gluten-free' },
      ],
    }
  }

  if (/nutella|hazelnut/.test(msg)) {
    return suggestTopping(
      'nutella',
      'Nutella is a classic move. Banana on top takes it over the edge.',
      selectedIds,
      ['banana'],
    )
  }

  if (/banana/.test(msg)) {
    return suggestTopping(
      'banana',
      'Banana is in. Want the hazelnut twin?',
      selectedIds,
      ['nutella'],
    )
  }

  if (/berry|berries|blueberry/.test(msg)) {
    return suggestTopping(
      'berries',
      'Berries love whipped cream and a maple finish.',
      selectedIds,
      ['whipped-cream', 'maple'],
    )
  }

  if (/chocolate/.test(msg)) {
    if (!pancakeState.base || pancakeState.base.id !== 'chocolate') {
      return {
        message: 'Chocolate mood? Try a cocoa base, then chips or syrup on top.',
        actions: [
          { label: 'Chocolate base', kind: 'set-base', baseId: 'chocolate' },
          {
            label: 'Add chocolate chips',
            kind: 'add-topping',
            toppingId: 'chocolate-chips',
          },
        ],
      }
    }
    return suggestTopping(
      'chocolate-chips',
      'Chips on a chocolate base — bold. Whipped cream softens it.',
      selectedIds,
      ['whipped-cream'],
    )
  }

  if (/maple|syrup/.test(msg)) {
    return suggestTopping(
      'maple',
      'Maple never hurts. A butter pat melts right into it.',
      selectedIds,
      ['butter'],
    )
  }

  if (/done|finish|ready|review|confirm/.test(msg)) {
    if (!pancakeState.base) {
      return {
        message: 'Almost — pick a base first, then we can review your stack.',
      }
    }
    return {
      message: 'Looks tasty. Ready to review and save?',
      actions: [{ label: 'Review pancake', kind: 'navigate-review' }],
    }
  }

  if (/help|what can|suggest/.test(msg)) {
    return proactiveSuggestion(pancakeState, selectedIds)
  }

  // Pairing-aware proactive tip based on current state
  if (msg.length < 3) {
    return {
      message: 'Tell me what you’re craving — fruit, chocolate, maple, vegan…',
    }
  }

  // Try to match a topping name in the message
  const matched = toppings.find((t) => msg.includes(t.name.toLowerCase()))
  if (matched) {
    return suggestTopping(
      matched.id,
      `${matched.name}? Good call. ${matched.description}`,
      selectedIds,
      matched.pairsWith,
    )
  }

  return proactiveSuggestion(pancakeState, selectedIds)
}

function greeting(state: PancakeState): AgentResponse {
  if (!state.base) {
    return {
      message:
        'Hey! I’m PancakeBot. Pick a base to start, or ask me for ideas — “something fruity,” “vegan,” or “surprise me.”',
      actions: [
        { label: 'Classic base', kind: 'set-base', baseId: 'classic' },
        { label: 'Surprise me', kind: 'surprise' },
      ],
    }
  }
  return proactiveSuggestion(
    state,
    new Set([
      ...state.toppings.map((t) => t.id),
      ...state.extras.map((e) => e.id),
    ]),
  )
}

function suggestTopping(
  toppingId: string,
  message: string,
  selectedIds: Set<string>,
  pairIds: string[] = [],
): AgentResponse {
  const actions: AgentAction[] = []
  if (!selectedIds.has(toppingId)) {
    actions.push({
      label: `Add ${getToppingById(toppingId)?.name ?? toppingId}`,
      kind: 'add-topping',
      toppingId,
    })
  }
  for (const pairId of pairIds) {
    if (!selectedIds.has(pairId)) {
      const pair = getToppingById(pairId)
      if (pair) {
        actions.push({
          label: `Add ${pair.name}`,
          kind: 'add-topping',
          toppingId: pair.id,
        })
      }
    }
  }
  return {
    message,
    actions: actions.length > 0 ? actions.slice(0, 3) : undefined,
  }
}

function proactiveSuggestion(
  state: PancakeState,
  selectedIds: Set<string>,
): AgentResponse {
  if (!state.base) {
    return {
      message:
        'Start with a base — buttermilk for tang, chocolate for dessert vibes, or vegan if you’re plant-based.',
      actions: [
        { label: 'Buttermilk', kind: 'set-base', baseId: 'buttermilk' },
        { label: 'Chocolate', kind: 'set-base', baseId: 'chocolate' },
      ],
    }
  }

  // Suggest pairing from last topping
  const last = state.toppings[state.toppings.length - 1]
  if (last?.pairsWith) {
    const nextPair = last.pairsWith.find((id) => !selectedIds.has(id))
    if (nextPair) {
      const pair = getToppingById(nextPair)
      if (pair) {
        return {
          message: `Since you picked ${last.name}, want to add ${pair.name}?`,
          actions: [
            {
              label: `Add ${pair.name}`,
              kind: 'add-topping',
              toppingId: pair.id,
            },
          ],
        }
      }
    }
  }

  if (selectedIds.size === 0) {
    return {
      message: `${state.base.name} base locked in. Fruit, syrup, or chocolate chips next?`,
      actions: [
        { label: 'Add banana', kind: 'add-topping', toppingId: 'banana' },
        { label: 'Add maple', kind: 'add-topping', toppingId: 'maple' },
        {
          label: 'Add chocolate chips',
          kind: 'add-topping',
          toppingId: 'chocolate-chips',
        },
      ],
    }
  }

  if (selectedIds.size >= 4) {
    return {
      message:
        'That’s a generous stack. Ready to review, or should I surprise you with a different combo?',
      actions: [
        { label: 'Review pancake', kind: 'navigate-review' },
        { label: 'Surprise me', kind: 'surprise' },
      ],
    }
  }

  const unused = toppings.find((t) => !selectedIds.has(t.id))
  return {
    message: unused
      ? `Looking solid. ${unused.name} could round it out — or ask me anything.`
      : 'Your pancake is packed. Ask me to review when you’re ready.',
    actions: unused
      ? [
          {
            label: `Add ${unused.name}`,
            kind: 'add-topping',
            toppingId: unused.id,
          },
        ]
      : [{ label: 'Review pancake', kind: 'navigate-review' }],
  }
}

export function resolveActionPayload(
  action: AgentAction,
): {
  base?: Base
  topping?: Topping
  surprise?: boolean
  navigateReview?: boolean
} {
  if (action.kind === 'set-base' && action.baseId) {
    return { base: bases.find((b) => b.id === action.baseId) }
  }
  if (action.kind === 'add-topping' && action.toppingId) {
    return { topping: getToppingById(action.toppingId) }
  }
  if (action.kind === 'surprise') return { surprise: true }
  if (action.kind === 'navigate-review') return { navigateReview: true }
  return {}
}
