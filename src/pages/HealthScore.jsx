import Navbar from "../components/Navbar";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

const batches = [
  { id: "B001", product: "Enzyme A", ph: 6.8, temp: 37, inoculum: 5, do2: 85, rpm: 200, yield: 92, status: "Running" },
  { id: "B002", product: "Probiotic X", ph: 7.0, temp: 36, inoculum: 5, do2: 88, rpm: 210, yield: 95, status: "Completed" },
  { id: "B003", product: "Ethanol B", ph: 5.9, temp: 39, inoculum: 9, do2: 70, rpm: 180, yield: 78, status: "Failed" },
  { id: "B004", product: "Enzyme A", ph: 6.7, temp: 37, inoculum: 4, do2: 83, rpm: 200, yield: 88, status: "Completed" },
];

const calcHealth = (b) => {
  let health = 0, stability = 0;
  const phOk = b.ph >= 6.5 && b.ph <= 7.2;
  const tempOk = b.temp >= 35 && b.temp <= 38;
  const inocOk = b.inoculum >= 3 && b.inoculum <= 7;
  const doOk = b.do2 >= 70 && b.do2 <= 90;
  const rpmOk = b.rpm >= 150 && b.rpm <= 250;

  health += phOk ? 22 : b.ph >= 6.0 && b.ph <= 7.5 ? 11 : 0;
  health += tempOk ? 22 : b.temp >= 32 && b.temp <= 40 ? 11 : 0;
  health += inocOk ? 18 : b.inoculum >= 2 && b.inoculum <= 9 ? 9 : 0;
  health += doOk ? 18 : 9;
  health += rpmOk ? 10 : 5;
  health += b.yield >= 90 ? 10 : b.yield >= 80 ? 6 : 0;

  stability = Math.round(health * 0.95 + (phOk && tempOk ? 5 : -3));
  const risk = Math.max(5, 100 - health);
  const confidence = Math.min(98, health + 5);
  const riskLevel = risk < 20 ? "Low" : risk < 40 ? "Medium" : risk < 60 ? "High" : "Critical";
  const riskColor = risk < 20 ? "#2E7D32" : risk < 40 ? "#E65100" : "#C62828";

  return { health: Math.round(health), stability: Math.round(stability), risk: Math.round(risk), confidence: Math.round(confidence), riskLevel, riskColor };
};

const GaugeRing = ({ value, size = 120, color, label, sub }) => {
  const r = size / 2 - 12;
  const cx = size / 2, cy = size / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <div style={{ textAlign: "center" }}>
      <svg width={size} height={size}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#E8EAF6" strokeWidth="10" />
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="10" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`} style={{ transition: "stroke-dashoffset 1s ease" }} />
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize={size < 100 ? "18" : "22"} fontWeight="800" fill={color}>{value}</text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="10" fill="#888">{sub || "%"}</text>
      </svg>
      <div style={{ fontSize: 12, color: "#666", marginTop: 4, fontWeight: 600 }}>{label}</div>
    </div>
  );
};

export default function HealthScore() {
  const scores = batches.map(b => ({ ...b, ...calcHealth(b) }));
  const active = scores.find(b => b.status === "Running") || scores[0];

  const radarData = [
    { axis: "pH", value: active.ph >= 6.5 && active.ph <= 7.2 ? 95 : 60 },
    { axis: "Temperature", value: active.temp >= 35 && active.temp <= 38 ? 92 : 55 },
    { axis: "Dissolved O2", value: active.do2 >= 70 && active.do2 <= 90 ? 88 : 50 },
    { axis: "Agitation", value: active.rpm >= 150 && active.rpm <= 250 ? 94 : 65 },
    { axis: "Inoculum", value: active.inoculum >= 3 && active.inoculum <= 7 ? 90 : 55 },
    { axis: "Yield Rate", value: active.yield || 88 },
  ];

  const trendData = scores.map(b => ({
    batch: b.id, health: b.health, stability: b.stability, risk: b.risk,
  }));

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #0d1b4b, #1a237e, #283593)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>FEROVIA · AFIE</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>🏥 Fermentation Health Engine</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Real-time Health Scoring · Stability Analysis · Risk Assessment · Confidence Scoring</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>

        {/* ACTIVE BATCH SCORES */}
        <div style={{ background: "white", borderRadius: 16, padding: "28px 32px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1a237e" }}>Active Batch — {active.id} ({active.product})</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>AFIE Health Analysis · Updated: Real-time</div>
            </div>
            <span style={{ background: "#E8EAF6", color: "#1a237e", padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>
              🔵 {active.status}
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, justifyItems: "center" }}>
            <GaugeRing value={active.health} color="#1a237e" label="Health Score" size={130} />
            <GaugeRing value={active.stability} color="#2E7D32" label="Stability Score" size={130} />
            <GaugeRing value={active.confidence} color="#1565C0" label="Confidence" size={130} />
            <div style={{ textAlign: "center", paddingTop: 20 }}>
              <div style={{ fontSize: 11, color: "#888", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>Risk Level</div>
              <div style={{ fontSize: 48, fontWeight: 800, color: active.riskColor }}>{active.risk}%</div>
              <div style={{ background: active.riskColor + "20", color: active.riskColor, padding: "6px 20px", borderRadius: 20, fontSize: 14, fontWeight: 700, marginTop: 8, display: "inline-block" }}>
                {active.riskLevel === "Low" ? "🟢" : active.riskLevel === "Medium" ? "🟡" : "🔴"} {active.riskLevel.toUpperCase()} RISK
              </div>
              <div style={{ marginTop: 12, fontSize: 12, color: "#666", maxWidth: 160 }}>
                {active.riskLevel === "Low" ? "All parameters within optimal range. Batch proceeding normally." : "Monitor parameters closely. Intervention may be required."}
              </div>
            </div>
          </div>
        </div>

        {/* RADAR + BAR */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>🕸️ Parameter Health Radar — {active.id}</div>
            <ResponsiveContainer width="100%" height={230}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E8EAF6" />
                <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11 }} />
                <Radar name="Health" dataKey="value" stroke="#3949AB" fill="#3949AB" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📊 Health Comparison — All Batches</div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="batch" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="health" fill="#3949AB" name="Health" radius={[4, 4, 0, 0]} />
                <Bar dataKey="stability" fill="#2E7D32" name="Stability" radius={[4, 4, 0, 0]} />
                <Bar dataKey="risk" fill="#E53935" name="Risk" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* ALL BATCHES TABLE */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📋 Health Scores — All Batches</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Batch", "Product", "Status", "Health Score", "Stability", "Risk %", "Risk Level", "Confidence", "Recommendation"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#3949AB", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scores.map((b, i) => (
                <tr key={b.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                  <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{b.id}</td>
                  <td style={{ padding: "12px 12px", fontSize: 13, color: "#555" }}>{b.product}</td>
                  <td style={{ padding: "12px 12px" }}>
                    <span style={{ background: b.status === "Running" ? "#E3F2FD" : b.status === "Completed" ? "#E8F5E9" : "#FFEBEE", color: b.status === "Running" ? "#1565C0" : b.status === "Completed" ? "#2E7D32" : "#C62828", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{b.status}</span>
                  </td>
                  <td style={{ padding: "12px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 60, height: 6, background: "#E8EAF6", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: `${b.health}%`, height: "100%", background: b.health >= 80 ? "#2E7D32" : b.health >= 60 ? "#E65100" : "#C62828", borderRadius: 3 }}></div>
                      </div>
                      <span style={{ fontSize: 13, fontWeight: 700, color: b.health >= 80 ? "#2E7D32" : "#C62828" }}>{b.health}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 600, color: "#1565C0" }}>{b.stability}</td>
                  <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 700, color: b.riskColor }}>{b.risk}%</td>
                  <td style={{ padding: "12px 12px" }}>
                    <span style={{ background: b.riskColor + "20", color: b.riskColor, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                      {b.riskLevel === "Low" ? "🟢" : b.riskLevel === "Medium" ? "🟡" : "🔴"} {b.riskLevel}
                    </span>
                  </td>
                  <td style={{ padding: "12px 12px", fontSize: 13, fontWeight: 600, color: "#1565C0" }}>{b.confidence}%</td>
                  <td style={{ padding: "12px 12px", fontSize: 12, color: "#555" }}>
                    {b.health >= 85 ? "✅ No action needed" : b.health >= 70 ? "⚡ Minor adjustments" : "⚠️ Immediate review"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}