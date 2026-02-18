"use client";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// @ts-ignore: No declaration file for 'leaflet'
import type { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
// @ts-ignore: No declaration file for 'leaflet'
import L from "leaflet";
import { useEffect } from "react";

// Fix default marker icon for leaflet in React/Next
function fixLeafletIcon() {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  });
}

const position: LatLngExpression = [-39.848739, -71.943275];

const OpenStreetMap = () => {
  useEffect(() => {
    fixLeafletIcon();
  }, []);
  // Solo renderizar el mapa si window está definido
  if (typeof window === "undefined") {
    return null;
  }
  return (
    <div className="flex flex-col items-center w-full">
      <MapContainer
        center={position as [number, number]}
        zoom={15}
        scrollWheelZoom={false}
        style={{ height: 220, width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution={"© OpenStreetMap contributors" as any}
        />
        <Marker position={position}>
          <Popup>
            MANAPUR<br />Los Raulies s/n, Neltume
          </Popup>
        </Marker>
      </MapContainer>
      <a
        href="https://maps.app.goo.gl/kdRBwYKvP5dWQ3YC8"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 text-blue-600 underline hover:text-blue-800 text-sm"
      >
        Ver en Google Maps
      </a>
    </div>
  );
};

export default OpenStreetMap;