<script lang='ts'>
  import type { GameResult, GameState } from './lib/types'
  import GameModes from './lib/components/GameModes.svelte'
  import Intro from './lib/components/Intro.svelte'
  import Quiz from './lib/components/Quiz.svelte'
  import Result from './lib/components/Result.svelte'
  import './app.css'

  let gameState = $state<GameState>('INTRO')
  let selectedMode = $state<string>('Klasik')
  let gameResults = $state<GameResult | null>(null)

  function startGame(mode: string) {
    selectedMode = mode
    gameState = 'PLAYING'
  }

  function finishGame(results: GameResult) {
    gameResults = results
    gameState = 'RESULT'
  }

  function restart() {
    gameState = 'MENU'
    gameResults = null
  }
</script>

<main class='min-h-screen bg-base-200 text-base-content overflow-x-hidden'>
  {#if gameState === 'INTRO'}
    <Intro onFinish={() => (gameState = 'MENU')} />
  {:else if gameState === 'MENU'}
    <GameModes onSelect={startGame} />
  {:else if gameState === 'PLAYING'}
    <Quiz mode={selectedMode} onFinish={finishGame} onQuit={restart} />
  {:else if gameState === 'RESULT' && gameResults}
    <Result results={gameResults} onRestart={restart} />
  {/if}
</main>

<style>
  :global(html, body) {
    margin: 0;
    padding: 0;
    height: 100%;
  }
</style>
