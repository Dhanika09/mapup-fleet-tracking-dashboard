import React, { useState, useEffect, useRef } from "react";
import MapView from "./components/MapView";
import TripTable from "./components/TripTable";
import FleetSummary from "./components/FleetSummary";
import Controls from "./components/Controls";
import { loadTrips } from "./utils/dataProcessor";
import "./App.css";

function App() {
  const [events, setEvents] = useState([]);
  const [vehicles, setVehicles] = useState({});
  const [trails, setTrails] = useState({});
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const indexRef = useRef(0);

  useEffect(() => {
    loadTrips().then(setEvents);
  }, []);

  useEffect(() => {
    if (!running || events.length === 0) return;

    const interval = setInterval(() => {
      if (indexRef.current >= events.length) {
        clearInterval(interval);
        return;
      }

      const e = events[indexRef.current];
      indexRef.current++;

      setVehicles((prev) => {
        const updated = {
          ...prev,
          [e.vehicle_id]: {
            lat: e.location?.lat || prev[e.vehicle_id]?.lat || 0,
            lng: e.location?.lng || prev[e.vehicle_id]?.lng || 0,
            speed_kmh: e.movement?.speed_kmh || 0,
            fuel: e.telemetry?.fuel_level_percent || prev[e.vehicle_id]?.fuel || null,
            status: e.event_type.includes("stopped")
              ? "stopped"
              : e.event_type.includes("cancelled")
              ? "cancelled"
              : "moving",
          },
        };

        return updated;
      });

      setTrails((prev) => {
        const oldTrail = prev[e.vehicle_id] || [];
        const newPoint = [e.location?.lat || 0, e.location?.lng || 0];
        return { ...prev, [e.vehicle_id]: [...oldTrail, newPoint].slice(-100) }; // keep last 100 points
      });
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [running, speed, events]);

  return (
    <div className="container">
      <h1>MapUp Fleet Tracking Dashboard</h1>
      <Controls speed={speed} setSpeed={setSpeed} running={running} setRunning={setRunning} />
      <FleetSummary vehicles={vehicles} />
      <div className="grid">
        <MapView vehicles={vehicles} trails={trails} />
        <TripTable vehicles={vehicles} />
      </div>
    </div>
  );
}

export default App;
