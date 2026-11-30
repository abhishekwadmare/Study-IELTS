import type { ComponentType } from 'react'
import { U4Directions, U4Locate, U4Market, U4Places } from './unit4'
import { U5Parts, U5Popper } from './unit5'
import { R2Hydro } from './reading'

export const FIGURES: Record<string, ComponentType> = {
  'r2-hydro': R2Hydro,
  'u5-parts': U5Parts,
  'u5-popper': U5Popper,
  'u4-places': U4Places,
  'u4-locate': U4Locate,
  'u4-directions': U4Directions,
  'u4-market': U4Market,
}
