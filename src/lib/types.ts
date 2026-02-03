import type { Country } from './mock'

export type GameState = 'INTRO' | 'MENU' | 'PLAYING' | 'RESULT'

export interface GameResult {
  score: number
  total: number
  answers: { country: Country, correct: boolean }[]
}
