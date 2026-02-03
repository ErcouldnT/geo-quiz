<script lang='ts'>
  import type { GameResult } from '../types'
  import { CheckCircle2, RefreshCcw, Share2, Trophy, XCircle } from '@lucide/svelte'

  import { fade, fly, scale } from 'svelte/transition'

  const { results, onRestart } = $props<{
    results: GameResult
    onRestart: () => void
  }>()

  const percentage = $derived(
    results ? Math.round((results.score / (results.total * 300)) * 100) : 0,
  )
</script>

<div class='p-6 max-w-2xl mx-auto flex flex-col items-center min-h-screen' in:fade>
  <div class='mb-8 text-center' in:scale={{ delay: 200 }}>
    <div
      class='inline-block p-6 rounded-full bg-warning/20 mb-4 border-4 border-warning animate-bounce'
    >
      <Trophy size={64} class='text-warning fill-warning' />
    </div>
    <h1 class='text-5xl font-black mb-2'>OYUN BİTTİ!</h1>
    <p class='text-xl text-base-content/60'>Harika bir performanstı!</p>
  </div>

  <div class='grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-8'>
    <div
      class='stats shadow bg-base-100 border border-base-300 overflow-hidden'
      in:fly={{ x: -20, delay: 400 }}
    >
      <div class='stat'>
        <div class='stat-title'>Toplam Puan</div>
        <div class='stat-value text-primary'>{results.score}</div>
        <div class='stat-desc'>En iyi skora yakın!</div>
      </div>
    </div>

    <div class='stats shadow bg-base-100 border border-base-300' in:fly={{ x: 20, delay: 600 }}>
      <div class='stat'>
        <div class='stat-title'>Başarı Oranı</div>
        <div class='stat-value text-secondary'>%{percentage}</div>
        <div class='stat-desc'>
          {results.total} sorudan {results.answers.filter((a: { correct: boolean }) => a.correct)
            .length} doğru
        </div>
      </div>
    </div>
  </div>

  <!-- Detailed Answers List -->
  <div
    class='w-full bg-base-100 rounded-3xl p-6 shadow-xl mb-8 border border-base-300'
    in:fly={{ y: 20, delay: 800 }}
  >
    <h3 class='font-bold text-lg mb-4 flex items-center gap-2'>
      <CheckCircle2 size={20} class='text-success' /> SORU ÖZETİ
    </h3>
    <div class='grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-2'>
      {#each results.answers as ans (ans.country.id)}
        <div
          class="flex items-center gap-3 p-3 rounded-2xl bg-base-200/50 border {ans.correct
            ? 'border-success/30'
            : 'border-error/30'}"
        >
          <span class='text-2xl'>{ans.country.flag}</span>
          <span class='flex-grow font-medium truncate'>{ans.country.name}</span>
          {#if ans.correct}
            <CheckCircle2 size={18} class='text-success' />
          {:else}
            <XCircle size={18} class='text-error' />
          {/if}
        </div>
      {/each}
    </div>
  </div>

  <div class='flex gap-4 w-full' in:fly={{ y: 20, delay: 1000 }}>
    <button class='btn btn-primary btn-lg flex-grow shadow-lg' onclick={onRestart}>
      <RefreshCcw size={20} /> TEKRAR OYNA
    </button>
    <button class='btn btn-outline btn-lg shadow-lg'>
      <Share2 size={20} /> PAYLAŞ
    </button>
  </div>
</div>

<style>
  /* Custom scrollbar for answer list */
  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  ::-webkit-scrollbar-thumb {
    background: var(--base-300);
    border-radius: 10px;
  }
</style>
