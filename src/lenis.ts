import type Lenis from 'lenis'

/** The page's single smooth-scroll instance, shared so overlays can pause it. */
export const scroller: { current: Lenis | null } = { current: null }
