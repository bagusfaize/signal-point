"use client";

import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { PointType } from "../types/type";
import L from 'leaflet';

// Fix marker
if (typeof window !== 'undefined') {
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}

interface PointsMapProps {
  points: PointType[];
  selectedId: number | null;
}

export default function MapData({
  points,
  selectedId,
}: PointsMapProps) {

  const markerRefs = useRef<Record<string, L.Marker>>({});

  useEffect(() => {
    if (selectedId && markerRefs.current[selectedId]) {
      markerRefs.current[selectedId].openPopup();
    }
  }, [selectedId]);

  // console.log('clg points', points);

  const center = useMemo<[number, number]>(() => {
    if (points.length === 0) return [0, 0];

    const latSum = points.reduce((sum, point) => sum + point.lat, 0);
    const lngSum = points.reduce((sum, point) => sum + point.lng, 0);

    return [latSum / points.length, lngSum / points.length];
  }, [points]);

  return (
    <div className="h-[450px] rounded overflow-hidden shadow">
      <MapContainer center={center} zoom={5} className="w-full h-[450px]">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
        />
        {points.map((point) => (
          <Marker 
            key={point.id} 
            position={[point.lat, point.lng]}
            ref={(ref) => {
            if (ref) markerRefs.current[point.id] = ref;
          }}
            >
            <Popup>
              <div>
                <strong>Operator:</strong> {point.operator} <br />
                <strong>RSRQ:</strong> {point.rsrq} <br />
                <strong>Lat:</strong> {point.lat} <br />
                <strong>Lng:</strong> {point.lng} 
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
