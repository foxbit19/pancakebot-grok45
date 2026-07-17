import { useContext } from 'react'
import { PancakeContext } from './pancakeContextInstance'

export function usePancake() {
  const ctx = useContext(PancakeContext)
  if (!ctx) {
    throw new Error('usePancake must be used within PancakeProvider')
  }
  return ctx
}
