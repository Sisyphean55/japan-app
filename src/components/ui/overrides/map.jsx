"use client";

import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Polyline, useMapEvents, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { getRoute, searchAddress } from "./utils";

// Fix para el icono de marcador
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Componente para mover la cámara cuando buscamos una dirección
function ChangeView({ center }) {
  const map = useMap();
  map.setView(center, 13);
  return null;
}

export default function Map() {
  const [points, setPoints] = useState([]);
  const [route, setRoute] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapCenter, setMapCenter] = useState([40.41, -3.70]); // Madrid por defecto

  // Manejar búsqueda de dirección
  const handleSearch = async (e) => {
    e.preventDefault();
    const results = await searchAddress(searchQuery);
    if (results && results.length > 0) {
      const { lat, lon } = results[0];
      const newPos = [parseFloat(lat), parseFloat(lon)];
      setMapCenter(newPos);
      // Añadimos el punto como si fuera un clic
      addPoint(newPos);
    }
  };

  const addPoint = async (latlng) => {
    const newPoints = [...points, latlng];
    if (newPoints.length > 2) {
      setPoints([latlng]);
      setRoute(null);
    } else {
      setPoints(newPoints);
      if (newPoints.length === 2) {
        const data = await getRoute(newPoints[0], newPoints[1]);
        setRoute(data);
      }
    }
  };

  // Capturador de clics manuales
  function ClickHandler() {
    useMapEvents({
      click: (e) => addPoint([e.latlng.lat, e.latlng.lng]),
    });
    return null;
  }

  return (
    <div style={{ width: "100%" }}>
      {/* Buscador */}
      <form onSubmit={handleSearch} style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Busca una calle o ciudad..."
          style={{ flex: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc", color: "black" }}
        />
        <button type="submit" style={{ padding: "8px 16px", background: "#0070f3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Buscar
        </button>
      </form>

      {/* Info de Ruta */}
      {route && (
        <div style={{ marginBottom: "10px", padding: "10px", background: "#e3f2fd", borderRadius: "8px", color: "#1565c0" }}>
          <strong>Distancia:</strong> {(route.distance / 1000).toFixed(2)} km | 
          <strong> Tiempo:</strong> {Math.round(route.duration / 60)} min
        </div>
      )}

      <MapContainer center={mapCenter} zoom={13} style={{ height: "500px", width: "100%", borderRadius: "10px" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <ChangeView center={mapCenter} />
        <ClickHandler />
        
        {points.map((p, i) => <Marker key={i} position={p} icon={icon} />)}
        
        {route && (
          <Polyline 
            positions={route.geometry.coordinates.map(coord => [coord[1], coord[0]])} 
            color="#0070f3" 
            weight={5}
          />
        )}
      </MapContainer>
    </div>
  );
}