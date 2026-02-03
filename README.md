# 🌍 Geo-Quiz

Svelte 5, TypeScript ve DaisyUI v5 kullanılarak geliştirilmiş, 10 farklı oyun moduna sahip etkileşimli bir dünya coğrafyası bilgi yarışması.

## 🚀 Özellikler

- **Svelte 5 (Runes):** En yeni reaktivite sistemi ile yüksek performans.
- **10 Benzersiz Oyun Modu:**
  - **Klasik:** Haritada işaretli ülkeyi bulma.
  - **Kıtalar:** Bölgesel uzmanlık (Avrupa, Asya vb.).
  - **Başkent:** Ülke-başkent eşleştirme.
  - **Hayalet Modu:** Ülke sınırları olmadan sadece şekil üzerinden tahmin.
  - **Bayrak Uzmanı:** Bayrak emojileri ile ülke tanıma.
  - **Kıyaslama:** Nüfus ve yüzölçümü karşılaştırmaları.
  - **Komşu:** Sınır komşularını bilme.
  - **Landmark:** Ünlü simgeleri (🗼, 🗽) ülkelerle eşleştirme.
  - **Emoji Bilmece:** 3 emoji ipucuyla ülke tahmini.
  - **Silüet Uzmanı:** İzole ülke şekillerinden tanıma.
- **Oyun Mekanikleri:** Kombo sistemi, can hakları, dinamik puanlama ve zaman kısıtlaması.
- **Kullanıcı Deneyimi:** 
  - İnteraktif açılış animasyonu ve tanıtım turu.
  - Mobil uyumlu tasarım ve detaylı sonuç özeti.
- **Veri Yapısı:** Dış API bağımlılığı yoktur; yerel GeoJSON ve mock verileri kullanılır.

## 🛠️ Teknolojiler

- **Framework:** [Svelte 5](https://svelte.dev/)
- **Harita:** [Leaflet.js](https://leafletjs.com/)
- **Stil:** [Tailwind CSS 4](https://tailwindcss.com/) + [DaisyUI v5](https://daisyui.com/)
- **İkonlar:** [@lucide/svelte](https://lucide.dev/)
- **Lint & Format:** [@antfu/eslint-config](https://github.com/antfu/eslint-config)

## 🏃 Kurulum ve Çalıştırma

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev

# Kod kalitesi kontrolü
npm run lint
npm run check
```

## 📦 Proje Yapısı

- `src/lib/components/`: Tüm oyun bileşenleri (Harita, Quiz, Sonuç vb.).
- `src/lib/mock.ts`: Ülke bilgileri, emojiler ve ilginç bilgiler.
- `public/countries.geojson`: Harita çizimi için gereken sınır verileri.

---

Geliştiren: **Erkut**
