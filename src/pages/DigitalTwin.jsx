import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

const simulate = (hour) => ({
  hour,
  ph: parseFloat((6.8 + Math.sin(hour * 0.15) * 0.2 + (Math.random() - 0.5) * 0.05).toFixed(2)),
  temp: parseFloat((37.0 + Math.sin(hour * 0.1) * 0.4 + (Math.random() - 0.5) * 0.1).toFixed(1)),
  do2: parseFloat((85 + Math.sin(hour * 0.2) * 5 - hour * 0.3 + (Math.random() - 0.5) * 1).toFixed(1)),
  biomass: parseFloat((0.1 * Math.exp(0.15 * hour)).toFixed(2)),
  rpm: Math.round(200 + Math.sin(hour * 0.05) * 5),
  foam: parseFloat((Math.max(0, hour * 0.3 - 5 + (Math.random() - 0.5) * 2)).toFixed(1)),
  yield: parseFloat((Math.min(92, hour * 2.1 + (Math.random() - 0.5) * 2)).toFixed(1)),
});

const buildHistory = () => Array.from({ length: 20 }, (_, i) => simulate(i * 2.4));

export default function DigitalTwin() {
  const [history, setHistory] = useState(buildHistory());
  const [live, setLive] = useState(simulate(48));
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(48);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      setElapsed(h => {
        const next = h + 0.5;
        const newPoint = simulate(next);
        setLive(newPoint);
        setHistory(prev => [...prev.slice(-29), { ...newPoint, hour: parseFloat(next.toFixed(1)) }]);
        return next;
      });
    }, 2000);
    return () => clearInterval(interval);
  }, [running]);

  const remaining = Math.max(0, 96 - elapsed).toFixed(0);
  const yieldForecast = Math.min(94, live.yield + (remaining > 0 ? 8 : 0)).toFixed(1);

  const Param = ({ label, value, unit, min, max, color, icon }) => {
    const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
    const inRange = value >= min && value <= max;
    return (
      <div style={{ background: "white", borderRadius: 12, padding: "16px 18px", border: `2px solid ${inRange ? color + "40" : "#E53935"}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 0.5 }}>{icon} {label}</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: inRange ? color : "#C62828", marginTop: 2 }}>{value}<span style={{ fontSize: 14, fontWeight: 400, marginLeft: 3 }}>{unit}</span></div>
          </div>
          <span style={{ background: inRange ? "#E8F5E9" : "#FFEBEE", color: inRange ? "#2E7D32" : "#C62828", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
            {inRange ? "✓ OK" : "⚠ DEV"}
          </span>
        </div>
        <div style={{ height: 5, background: "#F0F0F0", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: inRange ? color : "#E53935", borderRadius: 3, transition: "width 1s ease" }}></div>
        </div>
        <div style={{ fontSize: 10, color: "#aaa", marginTop: 4 }}>Range: {min}–{max} {unit}</div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #0d1b4b, #1a237e, #1565C0)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>FEROVIA · AFIE · SIMULATION</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>🧫 Fermentation Digital Twin</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Virtual Fermenter Simulation · Mathematical Model · Real-time Parameter Tracking</div>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <span style={{ background: running ? "#4CAF50" : "#F44336", padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
            {running ? "● LIVE SIMULATION" : "■ PAUSED"}
          </span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "3px 12px", borderRadius: 20, fontSize: 11 }}>Batch B001 · Hour {elapsed.toFixed(1)}</span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "3px 12px", borderRadius: 20, fontSize: 11 }}>Monod Kinetics Model</span>
        </div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>

        {/* CONTROLS */}
        <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
          <button onClick={() => setRunning(r => !r)}
            style={{ background: running ? "#C62828" : "#2E7D32", color: "white", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {running ? "⏸ Pause Simulation" : "▶ Resume Simulation"}
          </button>
          <button onClick={() => { setHistory(buildHistory()); setElapsed(48); setLive(simulate(48)); }}
            style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            🔄 Reset Twin
          </button>
          <div style={{ background: "white", borderRadius: 10, padding: "10px 18px", fontSize: 13, color: "#1a237e", fontWeight: 600, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
            ⏱ Elapsed: {elapsed.toFixed(1)} hrs
          </div>
          <div style={{ background: "white", borderRadius: 10, padding: "10px 18px", fontSize: 13, color: "#E65100", fontWeight: 600, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
            ⌛ Remaining: ~{remaining} hrs
          </div>
          <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)", borderRadius: 10, padding: "10px 18px", fontSize: 13, color: "white", fontWeight: 700, boxShadow: "0 2px 6px rgba(46,125,50,0.3)" }}>
            📈 Forecast: {yieldForecast}% yield
          </div>
        </div>

        {/* FERMENTER VISUAL */}
        <div style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 20, marginBottom: 24 }}>
          <div style={{ background: "white", borderRadius: 14, padding: "24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 16 }}>🏭 Virtual Fermenter</div>
            <svg width="200" height="280" viewBox="0 0 200 280">
              <ellipse cx="100" cy="40" rx="70" ry="20" fill="#B3E5FC" stroke="#0288D1" strokeWidth="2" />
              <rect x="30" y="40" width="140" height="180" rx="10" fill="#E1F5FE" stroke="#0288D1" strokeWidth="2" />
              <rect x="30" y={40 + 180 * (1 - live.biomass / 20)} width="140" height={180 * (live.biomass / 20)} rx="5" fill={`rgba(46, 125, 50, ${Math.min(0.7, live.biomass / 20 + 0.1)})`} />
              {live.foam > 3 && <rect x="30" y="35" width="140" height={Math.min(20, live.foam * 2)} rx="5" fill="rgba(255,255,255,0.8)" />}
              <line x1="100" y1="50" x2="100" y2="200" stroke="#1565C0" strokeWidth="2" strokeDasharray="4" />
              <circle cx="100" cy="130" r="3" fill="#1565C0">
                <animateTransform attributeName="transform" type="rotate" from="0 100 130" to="360 100 130" dur={`${Math.max(0.5, 2 - live.rpm / 200)}s`} repeatCount="indefinite" />
              </circle>
              <line x1="100" y1="130" x2="130" y2="110" stroke="#1565C0" strokeWidth="2">
                <animateTransform attributeName="transform" type="rotate" from="0 100 130" to="360 100 130" dur={`${Math.max(0.5, 2 - live.rpm / 200)}s`} repeatCount="indefinite" />
              </line>
              <line x1="100" y1="130" x2="70" y2="150" stroke="#1565C0" strokeWidth="2">
                <animateTransform attributeName="transform" type="rotate" from="0 100 130" to="360 100 130" dur={`${Math.max(0.5, 2 - live.rpm / 200)}s`} repeatCount="indefinite" />
              </line>
              <ellipse cx="100" cy="220" rx="70" ry="20" fill="#B3E5FC" stroke="#0288D1" strokeWidth="2" />
              <rect x="85" y="240" width="30" height="30" rx="5" fill="#E1F5FE" stroke="#0288D1" strokeWidth="2" />
              <text x="100" y="140" textAnchor="middle" fontSize="10" fill="#1a237e" fontWeight="700">{live.rpm} RPM</text>
              <text x="100" y="260" textAnchor="middle" fontSize="9" fill="#888">Outlet</text>
            </svg>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, width: "100%", marginTop: 8 }}>
              {[
                { label: "Biomass", val: live.biomass + " g/L" },
                { label: "Foam", val: live.foam.toFixed(1) + " cm" },
                { label: "Yield", val: live.yield + "%" },
                { label: "Forecast", val: yieldForecast + "%" },
              ].map(m => (
                <div key={m.label} style={{ background: "#F5F5F5", borderRadius: 6, padding: "6px 10px", textAlign: "center" }}>
                  <div style={{ fontSize: 10, color: "#888" }}>{m.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{m.val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* PARAM GRID */}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 16 }}>
              <Param label="pH" value={live.ph} unit="" min={6.5} max={7.2} color="#3949AB" icon="⚗️" />
              <Param label="Temperature" value={live.temp} unit="°C" min={35} max={38} color="#E65100" icon="🌡️" />
              <Param label="Dissolved O2" value={Math.max(50, live.do2)} unit="%" min={70} max={90} color="#1565C0" icon="💧" />
            </div>
            <div style={{ background: "white", borderRadius: 12, padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1a237e", marginBottom: 12 }}>📈 Real-time pH Trend</div>
              <ResponsiveContainer width="100%" height={150}>
                <LineChart data={history.slice(-15)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="hour" tickFormatter={v => v + "h"} tick={{ fontSize: 10 }} />
                  <YAxis domain={[6.0, 7.5]} tick={{ fontSize: 10 }} />
                  <Tooltip formatter={v => [v, "pH"]} />
                  <Line type="monotone" dataKey="ph" stroke="#3949AB" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* TREND CHARTS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>🦠 Biomass Growth Curve</div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" tickFormatter={v => v + "h"} tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip formatter={v => [v + " g/L", "Biomass"]} />
                <Area type="monotone" dataKey="biomass" stroke="#2E7D32" fill="#E8F5E9" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📈 Yield Accumulation</div>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" tickFormatter={v => v + "h"} tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip formatter={v => [v + "%", "Yield"]} />
                <Area type="monotone" dataKey="yield" stroke="#1a237e" fill="#E8EAF6" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}