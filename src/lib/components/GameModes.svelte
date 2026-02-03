<script lang='ts'>
  import {
    Activity,
    Flag,
    Globe,
    Landmark,
    Layers,
    Map,
    Puzzle,
    Search,
    Shapes,
    Users,
  } from '@lucide/svelte'
  import { fade, fly } from 'svelte/transition'

  const { onSelect } = $props<{ onSelect: (mode: string) => void }>()

  const modes = [
    {
      name: 'Klasik',
      desc: 'Haritadaki ülkeyi bul',
      icon: Globe,
      color: 'bg-primary',
    },
    {
      name: 'Kıtalar',
      desc: 'Bölgesel uzmanlık',
      icon: Layers,
      color: 'bg-secondary',
    },
    {
      name: 'Başkent',
      desc: 'Şehirleri eşleştir',
      icon: Search,
      color: 'bg-accent',
    },
    {
      name: 'Hayalet',
      desc: 'Sınırlar olmadan bul',
      icon: Map,
      color: 'bg-neutral',
    },
    {
      name: 'Bayrak',
      desc: 'Emojilerden tanı',
      icon: Flag,
      color: 'bg-info',
    },
    {
      name: 'Kıyaslama',
      desc: 'Nüfus ve alan karşılaştır',
      icon: Activity,
      color: 'bg-success',
    },
    {
      name: 'Komşu',
      desc: 'Sınırları keşfet',
      icon: Users,
      color: 'bg-warning',
    },
    {
      name: 'Landmark',
      desc: 'Simgeleri eşleştir',
      icon: Landmark,
      color: 'bg-error',
    },
    {
      name: 'Bilmeceler',
      desc: 'Emoji ipuçlarını çöz',
      icon: Puzzle,
      color: 'bg-indigo-500',
    },
    {
      name: 'Silüet',
      desc: 'Şeklinden tanı',
      icon: Shapes,
      color: 'bg-purple-500',
    },
  ]
</script>

<div class='p-6 max-w-4xl mx-auto' in:fade>
  <div class='text-center mb-10'>
    <h1 class='text-4xl font-black mb-2'>MODUNU SEÇ</h1>
    <p class='text-base-content/60'>Hangi alanda uzmansın?</p>
  </div>

  <div class='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
    {#each modes as mode, i (mode.name)}
      {@const Icon = mode.icon}
      <button
        class='card bg-base-100 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300 group overflow-hidden'
        onclick={() => onSelect(mode.name)}
        in:fly={{ y: 20, delay: i * 50 }}
      >
        <div class='card-body flex-row items-center gap-4 p-6'>
          <div
            class='p-3 rounded-2xl {mode.color} text-white group-hover:scale-110 transition-transform duration-300'
          >
            <Icon size={24} />
          </div>
          <div class='text-left'>
            <h3 class='font-bold text-lg'>{mode.name}</h3>
            <p class='text-xs text-base-content/60'>{mode.desc}</p>
          </div>
        </div>
      </button>
    {/each}
  </div>
</div>
