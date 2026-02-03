<script lang='ts'>
  import L from 'leaflet'
  import { onDestroy, onMount } from 'svelte'
  import 'leaflet/dist/leaflet.css'

  const {
    geoData,
    highlightId,
    ghostMode = false,
    onCountryClick,
  } = $props<{
    geoData: any
    highlightId?: string
    ghostMode?: boolean
    onCountryClick?: (id: string) => void
  }>()

  let mapElement: HTMLElement
  let map: L.Map
  let geoLayer: L.GeoJSON

  $effect(() => {
    if (map && geoData) {
      updateLayer()
    }
  })

  $effect(() => {
    // Run whenever highlightId, geoLayer, or map changes
    if (highlightId && geoLayer && map) {
      highlightCountry(highlightId)
    }
  })

  function updateLayer() {
    if (geoLayer)
      map.removeLayer(geoLayer)

    geoLayer = L.geoJSON(geoData, {
      style: _feature => ({
        fillColor: '#ffffff',
        weight: ghostMode ? 0 : 1,
        opacity: ghostMode ? 0 : 1,
        color: '#666',
        fillOpacity: 0.1,
      }),
      onEachFeature: (feature, layer) => {
        layer.on('click', () => {
          if (onCountryClick)
            onCountryClick(feature.properties.ISO_A2)
        })
      },
    }).addTo(map)
  }

  function highlightCountry(id: string) {
    if (!geoLayer || !map)
      return

    // Ensure map size is correct before zooming
    map.invalidateSize()

    geoLayer.eachLayer((layer: any) => {
      if (layer.feature.properties.ISO_A2 === id) {
        layer.setStyle({
          fillColor: '#3b82f6',
          fillOpacity: 0.6,
          weight: 2,
          opacity: 1,
          color: '#2563eb',
        })

        // Use a small timeout to ensure the map container is fully rendered
        setTimeout(() => {
          if (map && layer) {
            map.flyToBounds(layer.getBounds(), {
              padding: [50, 50],
              duration: 1.5,
            })
          }
        }, 100)
      }
      else {
        layer.setStyle({
          fillColor: '#ffffff',
          weight: ghostMode ? 0 : 1,
          opacity: ghostMode ? 0 : 1,
          fillOpacity: 0.1,
        })
      }
    })
  }

  onMount(() => {
    map = L.map(mapElement, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 10,
      zoomControl: false,
      attributionControl: false,
      // Lock map interactions
      dragging: false,
      touchZoom: false,
      doubleClickZoom: false,
      scrollWheelZoom: false,
      boxZoom: false,
      keyboard: false,
    })

    if (!ghostMode) {
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png').addTo(map)
    }
    else {
      // In ghost mode, we might just want a solid background
      mapElement.style.background = '#1a1a1a'
    }

    if (geoData)
      updateLayer()
  })

  onDestroy(() => {
    if (map)
      map.remove()
  })
</script>

<div bind:this={mapElement} class='w-full h-full rounded-2xl shadow-inner bg-base-300'></div>

<style>
  :global(.leaflet-container) {
    background: transparent !important;
  }
</style>
