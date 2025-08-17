import React, { useState } from "react";
import { Rectangle, CircleMarker, useMapEvents } from "react-leaflet";

export interface LatLng {
  lat: number;
  lng: number;
}

interface AreaSelectorProps {
  onSelectArea: (bounds: [LatLng, LatLng]) => void;
  onSelectPoint: (point: LatLng) => void;
}

const AreaSelector: React.FC<AreaSelectorProps> = ({ onSelectArea, onSelectPoint }) => {
  const [start, setStart] = useState<LatLng | null>(null);
  const [end, setEnd] = useState<LatLng | null>(null);
  const [moved, setMoved] = useState(false);
  const [mouseStart, setMouseStart] = useState<{ x: number; y: number } | null>(null);

  //shift + лкм для выделения области и просто лкм для выделения точки
  useMapEvents({
    mousedown(e) {
      const isLeft = e.originalEvent.button === 0;

      if (isLeft && e.originalEvent.shiftKey) {
        setStart(e.latlng);
        setEnd(null);
        setMoved(false);
      }

      if (isLeft && !e.originalEvent.shiftKey) {
        setMouseStart({ x: e.originalEvent.clientX, y: e.originalEvent.clientY });
      }
    },

    mousemove(e) {
      if (start) {
        setEnd(e.latlng);
        setMoved(true);
      }
    },

    mouseup(e) {
      const isLeft = e.originalEvent.button === 0;

      if (isLeft && e.originalEvent.shiftKey) {
        if (start && end && moved) {
          onSelectArea([
            { lat: Math.min(start.lat, end.lat), lng: Math.min(start.lng, end.lng) },
            { lat: Math.max(start.lat, end.lat), lng: Math.max(start.lng, end.lng) }
          ]);
        }
        setStart(null);
        setEnd(null);
        setMoved(false);
      }

      if (isLeft && !e.originalEvent.shiftKey && mouseStart) {
        // Проверка движения мыши для постановки точки
        const dx = e.originalEvent.clientX - mouseStart.x;
        const dy = e.originalEvent.clientY - mouseStart.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 5) {
          onSelectPoint(e.latlng);
        }

        setMouseStart(null);
      }
    }
  });

  return start && end && moved ? (
    <Rectangle
      bounds={[
        [Math.min(start.lat, end.lat), Math.min(start.lng, end.lng)],
        [Math.max(start.lat, end.lat), Math.max(start.lng, end.lng)]
      ]}
      pathOptions={{ color: "blue", weight: 1, dashArray: "4", fillOpacity: 0.1 }}
    />
  ) : null;
};

export default AreaSelector;
