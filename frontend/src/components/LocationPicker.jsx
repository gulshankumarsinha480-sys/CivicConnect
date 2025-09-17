import React, { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { getCurrentLocation } from "../services/geoLocation";

// Fix Leaflet default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Marker on double click
function LocationMarker({ setLocation }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    dblclick(e) {
      setPosition(e.latlng);
      setLocation(e.latlng);
    },
  });

  return position ? <Marker position={position} /> : null;
}

// Component to move map programmatically
function MapCenter({ coords }) {
  const map = useMap();
  if (coords) map.setView([coords.lat, coords.lng], 15); // zoom into location
  return null;
}

const LocationPicker = ({ setLocation }) => {
  const [mapVisible, setMapVisible] = useState(true);
  const [currentCoords, setCurrentCoords] = useState(null);

  const handleMyLocation = async () => {
    try {
      const coords = await getCurrentLocation();
      setLocation({ lat: coords.lat, lng: coords.lng });
      setCurrentCoords(coords); // save for auto-center
      alert(`Accuracy: ${Math.round(coords.accuracy)} meters`);
    } catch (err) {
      console.error("Error getting location:", err);
      alert("Could not fetch location");
    }
  };

  return (
    <div className="mt-4">
      <div className="flex gap-2 mb-3">
        <button
          type="button"
          onClick={() => setMapVisible(!mapVisible)}
          className="px-3 py-1 bg-gray-200 rounded"
        >
          {mapVisible ? "Hide Map" : "Show Map"}
        </button>
        <button
          type="button"
          onClick={handleMyLocation}
          className="px-3 py-1 bg-indigo-600 text-white rounded"
        >
          My Location
        </button>
      </div>

      {mapVisible && (
        <MapContainer
          center={[20.5937, 78.9629]} // Default India
          zoom={5}
          style={{ height: "300px", width: "100%" }}
          doubleClickZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker setLocation={setLocation} />
          {currentCoords && (
            <>
              <Marker position={[currentCoords.lat, currentCoords.lng]} />
              <MapCenter coords={currentCoords} />
            </>
          )}
        </MapContainer>
      )}
    </div>
  );
};

export default LocationPicker;
