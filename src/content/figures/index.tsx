import type { ComponentType } from 'react'
import { U4Directions, U4Locate, U4Market, U4Places } from './unit4'
import { U5Parts, U5Popper } from './unit5'
import { R2Hydro } from './reading'
import { W1Types, W3Paper, W4Town } from './writing'
import { T3School, T4Park, T5Town } from './tests'

export const FIGURES: Record<string, ComponentType> = {
  'r2-hydro': R2Hydro,
  'w1-types': W1Types,
  'w3-paper': W3Paper,
  'w4-town': W4Town,
  't3-school': T3School,
  't4-park': T4Park,
  't5-town': T5Town,
  'u5-parts': U5Parts,
  'u5-popper': U5Popper,
  'u4-places': U4Places,
  'u4-locate': U4Locate,
  'u4-directions': U4Directions,
  'u4-market': U4Market,
}
