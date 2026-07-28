import React, { useEffect, useRef, useState } from 'react'
import L from 'leaflet'

type Waypoint = { id: string; lat: number; lng: number }

export default function MapView() {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const leafletMap = useRef<L.Map | null>(null)
  const [waypoints, setWaypoints] = useState<Waypoint[]>([])

  useEffect(() => {
    if (!mapRef.current) return

    leafletMap.current = L.map(mapRef.current).setView([51.505, -0.09], 13)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(leafletMap.current)

    const onMapClick = (e: L.LeafletMouseEvent) => {
      const wp: Waypoint = { id: String(Date.now()), lat: e.latlng.lat, lng: e.latlng.lng }
      setWaypoints(wps => [...wps, wp])
    }

    leafletMap.current.on('click', onMapClick)

    return () => {
      leafletMap.current?.off('click', onMapClick)
      leafletMap.current?.remove()
    }
  }, [])

  useEffect(() => {
    if (!leafletMap.current) return

    // remove existing waypoint layer group
    const existing = leafletMap.current.eachLayer(layer => {
      // keep tile layers only
    })

    // A simple approach: keep markers in a layer group and recreate
    const layerGroup = L.layerGroup()
    waypoints.forEach(wp => {
      L.marker([wp.lat, wp.lng]).bindPopup(`Waypoint ${wp.id}`).addTo(layerGroup)
    })
    layerGroup.addTo(leafletMap.current)

    return () => {
      layerGroup.clearLayers()
      leafletMap.current && leafletMap.current.removeLayer(layerGroup)
    }
  }, [waypoints])

  return (
    <div className="map-container">
      <div ref={mapRef} id="map" style={{ height: '600px', width: '100%' }} />
      <div className="map-hint">Click on the map to add waypoints</div>
    </div>
  )
}
