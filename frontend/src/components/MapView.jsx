import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useContext } from "react";
import { ReportContext } from "../context/ReportContext";

export default function MapView() {
  const { reports } = useContext(ReportContext);

  return (
    <MapContainer center={[20.5937, 78.9629]} zoom={5} style={{ height: "500px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {reports.map((r) => (
        <Marker key={r.id} position={[r.lat, r.lng]}>
          <Popup>
            <strong>{r.title}</strong>
            <br />
            {r.description}
            {r.image && <img src={r.image} alt="issue" className="w-32 mt-2" />}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
