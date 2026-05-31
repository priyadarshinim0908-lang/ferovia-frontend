import Navbar from "../components/Navbar";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const healthData = {
  score: 87,
  stability: 91,
  risk: 14,
  confidence: 93,
  riskLevel: "Low",
};

const radarData = [
  { axis: "pH Stability", value: 92 },
  { axis: "Temperature", value: 88 },
  { axis: "DO Level", value: 85 },
  { axis: "RPM Control", value: 94 },
  { axis: "Inoculum", value: 90 },
  { axis: "Yield Rate", value: 87 },
];

const trendData = [
  { time: "0h", health: 72, yield: 20 },
  { time: "8h", health: 78, yield: 35 },
  { time: "16h", health: 82, yield: 52 },
  { time: "24h", health: 86, yield: 65 },
  { time: "32h", health: 87, yield: 74 },
  { time: "40h", health: 89, yield: 83 },
  { time: "48h", health: 87, yield: 91 },
];

const recommendations = [
  { priority: "HIGH", icon: "⬆️", action: "Increase Dissolved Oxygen", current: "85%", target: "88%", impact: "+4.2% Yield", color: "#C62828", bg: "#FFEBEE" },
  { priority: "MEDIUM", icon: "🌡️", action: "Reduce Temperature slightly", current: "37.8°C", target: "37.0°C", impact: "+1.8% Yield", color: "#E65100", bg: "#FFF3E0" },
  { priority: "MEDIUM", icon: "🔄", action: "Increase Agitation RPM", current: "200", target: "215", impact: "+2.1% Yield", color: "#E65100", bg: "#FFF3E0" },
  { priority: "LOW", icon: "⚗️", action: "Adjust pH buffer", current: "6.8", target: "6.9", impact: "+0.9% Yield", color: "#2E7D32", bg: "#E8F5E9" },
  { priority: "LOW", icon: "💧", action: "Maintain inoculum ratio", current: "5%", target: "5%", impact: "Stable", color: "#1565C0", bg: "#E3F2FD" },
];

const failures = [
  { batch: "B003", cause: "pH Drop below 6.0", type: "Primary", severity: "Critical", loss: "14%", action: "Increase buffer concentration to 0.1M" },
  { batch: "B003", cause: "Temperature spike 39.5°C", type: "Secondary", severity: "High", loss: "8%", action: "Check cooling system calibration" },
];

const alerts = [
  { type: "warning", icon: "⚠️", msg: "B001 — Temperature trending upward: 37.2°C → 37.8°C over last 4 hours", time: "14:32" },
  { type: "info", icon: "🤖", msg: "AFIE detected suboptimal DO levels in B001. Recommendation: Increase aeration rate", time: "13:15" },
  { type: "success", icon: "✅", msg: "B002 — All parameters within optimal range. High yield batch predicted (94%)", time: "11:00" },
  { type: "danger", icon: "🔴", msg: "B003 failure analysis complete. Root causes identified. See Root Cause Analysis below.", time: "Yesterday" },
];

const GaugeChart = ({ value, label, color, max = 100 }) => {
  const pct = (value / max) * 100;
  const angle = (pct / 100) * 180 - 90;
  const r = 60;
  const cx = 80, cy = 80;
  const startAngle = -180;
  const endAngle = startAngle + (pct / 100) * 180;
  const toRad = deg => (deg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startAngle));
  const y1 = cy + r * Math.sin(toRad(startAngle));
  const x2 = cx + r * Math.cos(toRad(endAngle));
  const y2 = cy + r * Math.sin(toRad(endAngle));
  const largeArc = pct > 50 ? 1 : 0;

  return (
    <div style={{ textAlign: "center" }}>
      <svg width="160" height="100" viewBox="0 0 160 100">
        <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#E0E0E0" strokeWidth="12" strokeLinecap="round" />
        <path d={`M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round" />
        <text x={cx} y={cy - 8} textAnchor="middle" fontSize="22" fontWeight="800" fill={color}>{value}</text>
        <text x={cx} y={cy + 8} textAnchor="middle" fontSize="10" fill="#888">{label}</text>
      </svg>
    </div>
  );
};

export default function AFIEIntelligence() {
  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #0d1b4b, #1a237e, #283593)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>FEROVIA · PATENT-PENDING</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>🧠 AFIE Intelligence Center</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Adaptive Fermentation Intelligence Engine · Real-time Analysis · Continuous Learning</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>

        {/* HEALTH SCORES */}
        <div style={{ background: "white", borderRadius: 16, padding: "24px 28px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e", marginBottom: 4 }}>🏥 Fermentation Health Engine</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 20 }}>Real-time scoring of active batch B001 · Updated every 30 minutes</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, alignItems: "center" }}>
            <GaugeChart value={healthData.score} label="Health Score" color="#1a237e" />
            <GaugeChart value={healthData.stability} label="Stability Score" color="#2E7D32" />
            <GaugeChart value={healthData.confidence} label="Confidence %" color="#1565C0" />
            <div style={{ textAlign: "center", padding: "16px" }}>
              <div style={{ fontSize: 11, color: "#888", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Risk Level</div>
              <div style={{ fontSize: 42, fontWeight: 800, color: "#2E7D32" }}>{healthData.risk}%</div>
              <div style={{ background: "#E8F5E9", color: "#2E7D32", padding: "4px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700, display: "inline-block", marginTop: 6 }}>
                🟢 LOW RISK
              </div>
            </div>
          </div>
        </div>

        {/* RADAR + TREND */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>🕸️ Parameter Health Radar</div>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E0E0E0" />
                <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11 }} />
                <Radar name="Health" dataKey="value" stroke="#3949AB" fill="#3949AB" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📈 Health & Yield Trend (B001)</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="health" stroke="#3949AB" fill="#E8EAF6" name="Health Score" />
                <Area type="monotone" dataKey="yield" stroke="#2E7D32" fill="#E8F5E9" name="Yield %" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI RECOMMENDATIONS */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 24, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e", marginBottom: 4 }}>🤖 AI Recommendation Engine</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 16 }}>Based on analysis of B001 vs 4 historical top-performing batches · Expected yield gain: +9.0%</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {recommendations.map((r, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", background: r.bg, border: `1px solid ${r.color}30`, borderRadius: 10, flexWrap: "wrap", gap: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 20 }}>{r.icon}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: r.color }}>{r.action}</div>
                    <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{r.current} → {r.target}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ background: r.color, color: "white", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>{r.priority}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: r.color }}>{r.impact}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, background: "#E8EAF6", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#1a237e", fontWeight: 500 }}>
            🎯 If all recommendations are applied: Current Yield 88% → <strong>Predicted Yield 94.2%</strong> · Cost saving: ₹3,200 per batch
          </div>
        </div>

        {/* FAILURE ALERTS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#C62828", marginBottom: 14 }}>🚨 Early Failure Detection</div>
            <div style={{ background: "#E8F5E9", borderRadius: 10, padding: "14px 16px", marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: "#2E7D32", fontWeight: 600, marginBottom: 4 }}>Active Batch B001</div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: "#444" }}>Failure Probability</span>
                <span style={{ fontSize: 14, fontWeight: 800, color: "#2E7D32" }}>8%</span>
              </div>
              <div style={{ height: 6, background: "#E0E0E0", borderRadius: 3, marginBottom: 8 }}>
                <div style={{ width: "8%", height: "100%", background: "#2E7D32", borderRadius: 3 }}></div>
              </div>
              <div style={{ fontSize: 12, color: "#666" }}>Risk Level: <strong style={{ color: "#2E7D32" }}>LOW</strong> · Estimated yield: 91–94% · No intervention needed</div>
            </div>
            <div style={{ background: "#FFEBEE", borderRadius: 10, padding: "14px 16px" }}>
              <div style={{ fontSize: 12, color: "#C62828", fontWeight: 600, marginBottom: 4 }}>Historical Pattern — Temperature Risk</div>
              <div style={{ fontSize: 12, color: "#555", lineHeight: 1.6 }}>
                Temperature trending: +0.6°C over 4 hours. If trend continues for 8 more hours → failure probability rises to 34%. Monitor closely.
              </div>
            </div>
          </div>

          <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#C62828", marginBottom: 14 }}>🔍 Root Cause Analysis — B003</div>
            {failures.map((f, i) => (
              <div key={i} style={{ background: i === 0 ? "#FFEBEE" : "#FFF3E0", borderRadius: 10, padding: "12px 14px", marginBottom: 10, border: `1px solid ${i === 0 ? "#EF9A9A" : "#FFCC80"}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: i === 0 ? "#C62828" : "#E65100" }}>{f.type} Cause</span>
                  <span style={{ fontSize: 11, background: i === 0 ? "#C62828" : "#E65100", color: "white", padding: "1px 8px", borderRadius: 10 }}>{f.severity}</span>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 4 }}>{f.cause}</div>
                <div style={{ fontSize: 12, color: "#666" }}>Yield Loss: <strong>{f.loss}</strong></div>
                <div style={{ fontSize: 12, color: "#444", marginTop: 4, background: "rgba(255,255,255,0.6)", padding: "6px 10px", borderRadius: 6 }}>
                  ✅ Action: {f.action}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AFIE ALERTS */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>🔔 AFIE Predictive Alerts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {alerts.map((a, i) => {
              const s = a.type === "warning" ? { bg: "#FFFDE7", border: "#F9A825", text: "#795548" } : a.type === "success" ? { bg: "#E8F5E9", border: "#43A047", text: "#2E7D32" } : a.type === "danger" ? { bg: "#FFEBEE", border: "#E53935", text: "#C62828" } : { bg: "#E3F2FD", border: "#1E88E5", text: "#1565C0" };
              return (
                <div key={i} style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 13, color: s.text }}>{a.icon} &nbsp;{a.msg}</div>
                  <div style={{ fontSize: 11, color: "#999", flexShrink: 0 }}>{a.time}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}