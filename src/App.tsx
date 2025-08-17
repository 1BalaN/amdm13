import React, { useState } from "react";
import { MapContainer, TileLayer, Rectangle, Marker, Popup, CircleMarker} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./App.css";
import AreaSelector from "./components/AreaSelector";
import Modal from "./components/Modal";

interface LatLng {
  lat: number;
  lng: number;
}

const App: React.FC = () => {
  const [bounds, setBounds] = useState<[LatLng, LatLng] | null>(null); //коордианты области
  const [point, setPoint] = useState<LatLng | null>(null);  //координаты точки

  return (
    <div className="app-container">
      <MapContainer center={[53.9, 27.5667]} zoom={12} className="map-container">
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <AreaSelector onSelectArea={setBounds} onSelectPoint={setPoint} />

        {bounds && (
          <Rectangle
            bounds={[
              [bounds[0].lat, bounds[0].lng],
              [bounds[1].lat, bounds[1].lng]
            ]}
            pathOptions={{ color: "red" }}
          />
        )}

        {point && (
          <CircleMarker
            center={[point.lat, point.lng]}
            radius={6}
            pathOptions={{ color: "red", fillColor: "red", fillOpacity: 1 }}
          />
        )}
      </MapContainer>

      {bounds && (
        <Modal onClose={() => setBounds(null)}>
          <h3>Координаты выделенной области</h3>
          <ul>
            <li>
              <strong>
                Юго-запад:
              </strong> 
              {bounds[0].lat.toFixed(5)}, {bounds[0].lng.toFixed(5)}
            </li>
            <li>
              <strong>
                Северо-восток:
              </strong> 
              {bounds[1].lat.toFixed(5)}, {bounds[1].lng.toFixed(5)}
            </li>
          </ul>
        </Modal>
      )}

      {point && (
        <Modal onClose={() => setPoint(null)}>
          <h3>Координаты точки</h3>
          <p>{point.lat.toFixed(5)}, {point.lng.toFixed(5)}</p>
        </Modal>
      )}
    </div>
  );
};

export default App;
