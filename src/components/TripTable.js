export default function TripTable({ vehicles }) {
  const rows = Object.entries(vehicles);
  return (
    <div style={{ maxHeight: "80vh", overflow: "auto" }}>
      <h2>Active Trips</h2>
      <table border="1" cellPadding="8" width="100%">
        <thead>
          <tr>
            <th>Vehicle</th>
            <th>Status</th>
            <th>Speed (km/h)</th>
            <th>Fuel (%)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([id, v]) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{v.status}</td>
              <td>{v.speed_kmh?.toFixed(1) || 0}</td>
              <td>{v.fuel || "N/A"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
