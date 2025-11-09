import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

const truckIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/743/743922.png",
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35]
});

// Helper to auto-center map on first vehicle
function AutoCenter({ vehicles }) {
  const map = useMap();

  useEffect(() => {
    const positions = Object.values(vehicles).map(v => [v.lat, v.lng]);
    if (positions.length > 0) {
      const bounds = L.latLngBounds(positions);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [vehicles, map]);

  return null;
}

export default function MapView({ vehicles, trails }) {
  return (
    <MapContainer
      center={[20.5937, 78.9629]} // India default
      zoom={5}
      scrollWheelZoom={true}
      style={{ width: "100%", height: "80vh", borderRadius: "10px" }}
    >
      <TileLayer
        attribution='&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {Object.entries(vehicles).map(([id, v]) => (
        <Marker key={id} position={[v.lat, v.lng]} icon={truckIcon}>
          <Popup>
            <b>{id}</b><br />
            Status: {v.status}<br />
            Speed: {v.speed_kmh?.toFixed(1)} km/h<br />
            Fuel: {v.fuel || "N/A"}%
          </Popup>
        </Marker>
      ))}

      {/* Draw trail for each vehicle */}
      {Object.entries(trails).map(([id, coords]) => (
        <Polyline key={id} positions={coords} color="orange" />
      ))}

      <AutoCenter vehicles={vehicles} />
    </MapContainer>
  );
}
