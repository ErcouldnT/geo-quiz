const fs = require('node:fs')

const rawData = fs.readFileSync('/home/erkut/Code/Erkut/all_countries.json')
const countries = JSON.parse(rawData)

function getFlagEmoji(countryCode) {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt())
  return String.fromCodePoint(...codePoints)
}

const manualData = {
  TR: {
    landmark: '🕌',
    riddleEmojis: ['🥙', '🕌', '☕'],
    fact: 'Türkiye, iki kıtayı birbirine bağlayan eşsiz bir konuma sahiptir.',
  },
  FR: {
    landmark: '🗼',
    riddleEmojis: ['🥖', '🗼', '🍷'],
    fact: 'Fransa, dünyanın en çok ziyaret edilen ülkesidir.',
  },
  IT: {
    landmark: '🍕',
    riddleEmojis: ['🍕', '🏛️', '🇮🇹'],
    fact: 'İtalya, dünyada en çok UNESCO Dünya Mirası Alanı\'na sahip ülkedir.',
  },
  JP: {
    landmark: '👘',
    riddleEmojis: ['🍣', '🌸', '🏯'],
    fact: 'Japonya, 6.800\'den fazla adadan oluşan bir takımadadır.',
  },
  BR: {
    landmark: '⚽',
    riddleEmojis: ['⚽', '💃', '🌴'],
    fact: 'Brezilya, Amazon Yağmur Ormanları\'nın çoğuna ev sahipliği yapar.',
  },
  EG: {
    landmark: '🏜️',
    riddleEmojis: ['🏜️', '📐', '🐫'],
    fact: 'Mısır, dünyanın en eski medeniyetlerinden biridir.',
  },
  US: {
    landmark: '🗽',
    riddleEmojis: ['🍔', '🗽', '🏀'],
    fact: 'ABD, dünyanın en büyük ekonomisine sahip ülkedir.',
  },
  CN: {
    landmark: '🧱',
    riddleEmojis: ['🥡', '🧱', '🐼'],
    fact: 'Çin Seddi, dünyanın insan yapımı en uzun yapısıdır.',
  },
  IN: {
    landmark: '🕌',
    riddleEmojis: ['🍛', '🕌', '🕉️'],
    fact: 'Hindistan, dünyanın en kalabalık ülkesi olma yolundadır.',
  },
  DE: {
    landmark: '🏰',
    riddleEmojis: ['🍺', '🚗', '🏰'],
    fact: 'Almanya, dünyanın en çok kale bulunan ülkelerinden biridir.',
  },
  GB: {
    landmark: '🏰',
    riddleEmojis: ['☕', '👑', '🏰'],
    fact: 'Birleşik Krallık, üzerinde güneş batmayan imparatorluk olarak bilinirdi.',
  },
  ES: {
    landmark: '💃',
    riddleEmojis: ['🥘', '💃', '🏖️'],
    fact: 'İspanya, dünyanın en büyük zeytinyağı üreticisidir.',
  },
}

const result = countries.map((c) => {
  const turName = c.translations?.tur?.common || c.name.common
  const continentMap = {
    Europe: 'Avrupa',
    Africa: 'Afrika',
    Asia: 'Asya',
    Americas: 'Amerika',
    Oceania: 'Okyanusya',
    Antarctic: 'Antarktika',
  }
  const continent = continentMap[c.region] || c.region

  const base = {
    id: c.cca2,
    name: turName,
    capital: c.capital?.[0] || 'Bilinmiyor',
    continent,
    population: c.population,
    area: c.area,
    flag: getFlagEmoji(c.cca2),
    landmark: '📍',
    riddleEmojis: ['🌍', '📍', '🏳️'],
    fact: `${turName}, ${continent} kıtasında yer alan bir ülkedir.`,
    neighbors: c.borders || [],
  }

  if (manualData[c.cca2]) {
    return { ...base, ...manualData[c.cca2] }
  }
  return base
})

const content = `export interface Country {
  id: string;
  name: string;
  capital: string;
  continent: string;
  population: number;
  area: number;
  flag: string;
  landmark: string;
  riddleEmojis: string[];
  fact: string;
  neighbors: string[];
}

export const countries: Country[] = ${JSON.stringify(result, null, 2)};
`

fs.writeFileSync('/home/erkut/Code/Erkut/src/lib/mock.ts', content)
// eslint-disable-next-line no-console
console.log('mock.ts updated with', result.length, 'countries')
