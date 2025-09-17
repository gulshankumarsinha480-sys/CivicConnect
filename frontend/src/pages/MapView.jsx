import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet’s default marker issue (icons not showing)
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconAnchor: [12, 41], // point of the icon which corresponds to marker's location
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapView = () => {
  // Example center (your city) → [lat, lng]
  const center = [28.6139, 77.209]; // New Delhi

  // Example issues with coordinates
  const issues = [
    {
      id: 1,
      title: "Garbage Overflow",
      description: "Uncollected garbage near market.",
      coords: [28.6145, 77.208],
    },
    {
      id: 2,
      title: "Broken Street Light",
      description: "Street light not working.",
      coords: [28.6125, 77.21],
    },
  ];

  return (
    <div className="container mx-auto px-6 lg:px-20 py-10">
      <h1 className="text-2xl font-bold mb-6">Issues Map</h1>

      <div className="w-full h-[500px] rounded-lg overflow-hidden shadow-lg">
        <MapContainer center={center} zoom={14} style={{ height: "100%", width: "100%" }}>
          {/* Base map layer */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Issue markers */}
          {issues.map((issue) => (
            <Marker key={issue.id} position={issue.coords}>
              <Popup>
                <h3 className="font-bold">{issue.title}</h3>
                <p className="text-sm">{issue.description}</p>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapView;
