import type { ComponentType } from 'react'
import { U4Directions, U4Locate, U4Market, U4Places } from './unit4'

export const FIGURES: Record<string, ComponentType> = {
  'u4-places': U4Places,
  'u4-locate': U4Locate,
  'u4-directions': U4Directions,
  'u4-market': U4Market,
}
