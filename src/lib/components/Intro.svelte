<script lang='ts'>
  import { Globe, Heart, MousePointer2, Trophy } from '@lucide/svelte'
  import { onMount } from 'svelte'
  import { fade, fly, scale } from 'svelte/transition'

  const { onFinish } = $props<{ onFinish: () => void }>()

  let step = $state(0)
  const steps = [
    {
      title: 'Dünyayı Keşfet',
      desc: 'Her soruda harita seni farklı bir noktaya götürecek.',
      icon: Globe,
      color: 'text-primary',
    },
    {
      title: 'Doğruyu Seç',
      desc: '4 seçenek arasından doğru olanı bulmak için sadece 10 saniyen var!',
      icon: MousePointer2,
      color: 'text-secondary',
    },
    {
      title: 'Komboları Yakala',
      desc: 'Üst üste doğru cevaplarla puanını katla, liderliğe oyna.',
      icon: Trophy,
      color: 'text-accent',
    },
    {
      title: 'Canlarını Koru',
      desc: '3 yanlış hakkın var. Dikkatli ol!',
      icon: Heart,
      color: 'text-error',
    },
  ]

  function next() {
    if (step < steps.length - 1) {
      step++
    }
    else {
      onFinish()
    }
  }

  onMount(() => {
  // Auto-advance or wait for user? Let's wait for user to make it interactive.
  })
</script>

<div
  class='flex flex-col items-center justify-center min-h-screen p-6 text-center max-w-md mx-auto'
  in:fade
>
  <div class='mb-8'>
    <h1
      class='text-4xl font-black mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent'
    >
      GEO-QUIZ
    </h1>
    <p class='text-base-content/60 font-medium'>Coğrafya Bilgini Konuştur</p>
  </div>

  <div class='card bg-base-100 shadow-2xl w-full border border-base-300'>
    <div class='card-body items-center text-center py-12'>
      {#key step}
        {@const Icon = steps[step].icon}
        <div class='mb-6 p-4 rounded-full bg-base-200' in:scale={{ duration: 400, start: 0.5 }}>
          <Icon size={48} class={steps[step].color} />
        </div>

        <h2 class='card-title text-2xl font-bold mb-2' in:fly={{ y: 20, duration: 400 }}>
          {steps[step].title}
        </h2>
        <p
          class='text-base-content/70 leading-relaxed mb-8'
          in:fly={{ y: 20, duration: 400, delay: 100 }}
        >
          {steps[step].desc}
        </p>
      {/key}

      <div class='card-actions w-full'>
        <button class='btn btn-primary btn-lg w-full font-bold shadow-lg' onclick={next}>
          {step === steps.length - 1 ? 'BAŞLAYALIM!' : 'SONRAKİ'}
        </button>
      </div>

      <div class='flex gap-2 mt-6'>
        {#each steps as _, i (i)}
          <div
            class="h-2 w-8 rounded-full transition-all duration-300 {i === step
              ? 'bg-primary'
              : 'bg-base-300'}"
          ></div>
        {/each}
      </div>
    </div>
  </div>
</div>
