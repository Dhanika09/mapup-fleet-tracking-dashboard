export default function Controls({ speed, setSpeed, running, setRunning }) {
  return (
    <div style={{ marginTop: "10px" }}>
      <button onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Start"}
      </button>
      <select onChange={e => setSpeed(Number(e.target.value))} value={speed}>
        <option value="1">1x</option>
        <option value="5">5x</option>
        <option value="10">10x</option>
      </select>
    </div>
  );
}
