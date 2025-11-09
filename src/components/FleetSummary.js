export default function FleetSummary({ vehicles }) {
  const total = Object.keys(vehicles).length;
  const moving = Object.values(vehicles).filter(v => v.status === "moving").length;
  const stopped = Object.values(vehicles).filter(v => v.status === "stopped").length;

  return (
    <div style={{ marginTop: "10px" }}>
      <h2>Fleet Summary</h2>
      <p>Total Vehicles: {total}</p>
      <p>Moving: {moving}</p>
      <p>Stopped: {stopped}</p>
    </div>
  );
}
