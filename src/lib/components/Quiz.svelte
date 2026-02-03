<script lang='ts'>
  import type { Country } from '../mock'
  import type { GameResult } from '../types'
  import { CheckCircle2, Heart, XCircle, Zap } from '@lucide/svelte'
  import { onDestroy, onMount, tick } from 'svelte'
  import { fade, fly, scale } from 'svelte/transition'
  import { countries } from '../mock'

  import Map from './Map.svelte'

  const { mode, onFinish, onQuit } = $props<{
    mode: string
    onFinish: (results: GameResult) => void
    onQuit: () => void
  }>()

  // State
  // State
  let geoData = $state<any>(null)
  let currentCountry = $state<Country | null>(null)
  let options = $state<Country[]>([])
  let score = $state(0)
  let combo = $state(0)
  let health = $state(3)
  let timeLeft = $state(10)
  let questionIndex = $state(0)
  let answers = $state<{ country: Country, correct: boolean }[]>([])
  let feedback = $state<'CORRECT' | 'WRONG' | null>(null)
  let isLoading = $state(true)
  let showFact = $state(false)

  // Derived
  const multiplier = $derived(Math.min(3, 1 + Math.floor(combo / 3)))

  async function loadGeoData() {
    const res = await fetch('/countries.geojson')
    geoData = await res.json()
    isLoading = false
    await tick()
    nextQuestion()
  }

  // Valid countries present in the GeoJSON
  const VALID_CODES = [
    'AE',
    'AF',
    'AL',
    'AM',
    'AO',
    'AQ',
    'AR',
    'AT',
    'AU',
    'AZ',
    'BA',
    'BD',
    'BE',
    'BF',
    'BG',
    'BI',
    'BJ',
    'BN',
    'BO',
    'BR',
    'BS',
    'BT',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CU',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'GA',
    'GB',
    'GE',
    'GH',
    'GL',
    'GM',
    'GN',
    'GQ',
    'GR',
    'GT',
    'GW',
    'GY',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IN',
    'IQ',
    'IR',
    'IS',
    'IT',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KP',
    'KR',
    'KW',
    'KZ',
    'LA',
    'LB,',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MD',
    'ME',
    'MG',
    'MK',
    'ML',
    'MM',
    'MN',
    'MR',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NG',
    'NI',
    'NL',
    'NP',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PG',
    'PH',
    'PK',
    'PL',
    'PR',
    'PS',
    'PT',
    'PY',
    'QA',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SD',
    'SE',
    'SI',
    'SK',
    'SL',
    'SN',
    'SO',
    'SR',
    'SS',
    'SV',
    'SY',
    'SZ',
    'TD',
    'TF',
    'TG',
    'TH',
    'TJ',
    'TL',
    'TM',
    'TN',
    'TR',
    'TT',
    'TW',
    'TZ',
    'UA',
    'UG',
    'US',
    'UY',
    'UZ',
    'VE',
    'VN',
    'VU',
    'XK',
    'YE',
    'ZA',
    'ZM',
    'ZW',
  ]
  const validCountries = countries.filter(c => VALID_CODES.includes(c.id))

  let timerInterval: ReturnType<typeof setInterval> | undefined

  function nextQuestion() {
    if (health <= 0) {
      finish()
      return
    }

    showFact = false
    feedback = null
    timeLeft = 10
    questionIndex++

    // Filter pool based on mode and validity
    let pool = validCountries
    if (mode === 'Kıtalar') {
      pool = validCountries.filter(c => c.continent === 'Avrupa')
    }
    else if (mode === 'Başkent') {
      // Ensure we have countries with valid capitals
      pool = validCountries.filter(c => c.capital && c.capital !== 'Bilinmiyor')
    }

    if (pool.length === 0) {
      console.error('Pool is empty for mode:', mode)
      pool = validCountries // Fallback to all valid countries
    }

    let random
    do {
      random = pool[Math.floor(Math.random() * pool.length)]
    } while (random.id === currentCountry?.id && pool.length > 1)

    currentCountry = random

    // Pick 3 random distractors from the same pool if possible
    const distractorPool = pool.length >= 4 ? pool : validCountries
    const others = distractorPool.filter(c => c.id !== random.id)
    const shuffled = [...others].sort(() => 0.5 - Math.random())
    options = [random, ...shuffled.slice(0, 3)].sort(() => 0.5 - Math.random())

    startTimer()
  }

  function startTimer() {
    clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft -= 0.1
      }
      else {
        handleAnswer(null) // Time's up
      }
    }, 100)
  }

  function handleAnswer(answer: Country | null) {
    clearInterval(timerInterval)
    const isCorrect = answer?.id === currentCountry?.id

    if (isCorrect) {
      feedback = 'CORRECT'
      score += 100 * multiplier
      combo += 1
      showFact = true
    }
    else {
      feedback = 'WRONG'
      health -= 1
      combo = 0
    }

    answers = [...answers, { country: currentCountry!, correct: isCorrect }]

    setTimeout(
      () => {
        if (health > 0) {
          nextQuestion()
        }
        else {
          finish()
        }
      },
      isCorrect ? 3000 : 1500,
    )
  }

  function finish() {
    onFinish({ score, total: answers.length, answers })
  }

  onMount(loadGeoData)
  onDestroy(() => clearInterval(timerInterval))
</script>

<div class='flex flex-col h-screen max-w-5xl mx-auto p-4 gap-4' in:fade>
  <!-- Header -->
  <div
    class='flex items-center justify-between bg-base-100 p-4 rounded-2xl shadow-lg border border-base-300'
  >
    <div class='flex items-center gap-3'>
      <button class='btn btn-ghost btn-circle btn-sm' onclick={onQuit}>
        <XCircle />
      </button>
      <div>
        <h2 class='font-black text-lg leading-none'>
          {mode.toUpperCase()}
        </h2>
        <p class='text-[10px] text-base-content/50'>
          SEVİYE {questionIndex + 1}
        </p>
      </div>
    </div>

    <div class='flex gap-4 items-center'>
      <div class='flex flex-col items-end'>
        <span class='text-xs font-bold text-primary flex items-center gap-1'>
          <Zap size={12} fill='currentColor' />
          {multiplier}x KOMBO
        </span>
        <span class='text-2xl font-black'>{score}</span>
      </div>
      <div class='flex gap-1'>
        {#each Array.from({ length: 3 }) as _, i (i)}
          <Heart
            size={24}
            class={i < health ? 'text-error' : 'text-base-300'}
            fill={i < health ? 'currentColor' : 'none'}
          />
        {/each}
      </div>
    </div>
  </div>

  <!-- Map Area -->
  <div
    class='flex-grow relative min-h-[300px] bg-base-100 rounded-2xl overflow-hidden shadow-xl border border-base-300'
  >
    {#if !isLoading && geoData}
      <Map {geoData} highlightId={currentCountry?.id} ghostMode={mode === 'Hayalet'} />
    {:else}
      <div class='absolute inset-0 flex items-center justify-center bg-base-200'>
        <span class='loading loading-ring loading-lg text-primary'></span>
      </div>
    {/if}

    <!-- Timer Bar -->
    <div class='absolute top-0 left-0 w-full h-2 bg-base-300/50 z-[1000]'>
      <div
        class='h-full bg-primary transition-all duration-100'
        style='width: {(timeLeft / 10) * 100}%'
      ></div>
    </div>

    <!-- Feedback Overlay -->
    {#if feedback}
      <div
        class='absolute inset-0 z-[1001] flex items-center justify-center pointer-events-none'
        in:scale
      >
        {#if feedback === 'CORRECT'}
          <div
            class='bg-success/90 text-success-content p-8 rounded-full shadow-2xl scale-110 animate-pulse'
          >
            <CheckCircle2 size={120} />
          </div>
        {:else}
          <div class='bg-error/90 text-error-content p-8 rounded-full shadow-2xl'>
            <XCircle size={120} />
          </div>
        {/if}
      </div>
    {/if}

    <!-- Fun Fact Card -->
    {#if showFact && currentCountry}
      <div
        class='absolute bottom-4 left-4 right-4 z-[1001] card bg-base-100/90 backdrop-blur shadow-xl border border-primary/20'
        in:fly={{ y: 50 }}
      >
        <div class='card-body p-4 flex-row items-center gap-4'>
          <div class='text-4xl'>{currentCountry.flag}</div>
          <div>
            <h3 class='font-bold text-primary'>Biliyor muydunuz?</h3>
            <p class='text-sm italic'>{currentCountry.fact}</p>
          </div>
        </div>
      </div>
    {/if}
  </div>

  <!-- Question / Options -->
  <div class='grid grid-cols-1 gap-4 shrink-0 mb-4'>
    <div class='text-center p-2'>
      {#if mode === 'Bayrak'}
        <div class='text-6xl mb-2' in:scale>{currentCountry?.flag}</div>
        <p class='font-bold'>Bu bayrak hangi ülkeye ait?</p>
      {:else if mode === 'Bilmeceler'}
        <div class='flex justify-center gap-4 text-5xl mb-2'>
          {#each currentCountry?.riddleEmojis || [] as emoji, i (i)}
            <span in:scale>{emoji}</span>
          {/each}
        </div>
        <p class='font-bold'>İpuçları hangi ülkeyi anlatıyor?</p>
      {:else if mode === 'Landmark'}
        <div class='text-6xl mb-2' in:scale>
          {currentCountry?.landmark}
        </div>
        <p class='font-bold'>Bu simge hangi ülkede bulunur?</p>
      {:else if mode === 'Başkent'}
        <p class='text-xl mb-1'>
          Başkenti <span class='text-primary font-black underline'>{currentCountry?.capital}</span> olan
          ülke hangisidir?
        </p>
      {:else}
        <p class='text-xl font-bold'>Haritada işaretlenen ülke hangisidir?</p>
      {/if}
    </div>

    <div class='grid grid-cols-2 gap-3'>
      {#each options as option (option.id)}
        <button
          class="btn btn-lg h-24 sm:h-20 text-lg sm:text-base normal-case flex-col gap-1 border-2 {feedback
            && option.id === currentCountry?.id
            ? 'btn-success text-white'
            : 'bg-base-100 hover:bg-base-200 border-base-300'}"
          disabled={!!feedback}
          onclick={() => handleAnswer(option)}
        >
          {#if mode === 'Bayrak'}
            <span class='text-2xl'>{option.name}</span>
          {:else}
            <span class='text-2xl'>{option.flag}</span>
            <span class='font-bold'>{option.name}</span>
          {/if}
        </button>
      {/each}
    </div>
  </div>
</div>

<style>
  :global(.leaflet-container) {
    width: 100% !important;
    height: 100% !important;
  }
</style>
