import Navbar from "../components/Navbar";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line
} from "recharts";

const batchData = [
  { batch: "B001", yield: 92, cost: 25000 },
  { batch: "B002", yield: 95, cost: 22000 },
  { batch: "B003", yield: 78, cost: 28000 },
  { batch: "B004", yield: 88, cost: 24000 },
];

const trendData = [
  { day: "Day 1", yield: 20 },
  { day: "Day 2", yield: 45 },
  { day: "Day 3", yield: 60 },
  { day: "Day 4", yield: 72 },
  { day: "Day 5", yield: 85 },
  { day: "Day 6", yield: 92 },
];

const bestBatch = batchData.reduce((a, b) => (a.yield > b.yield ? a : b));
const avgYield = Math.round(batchData.reduce((s, b) => s + b.yield, 0) / batchData.length);

const S = {
  page: { minHeight: "100vh", width: "100%", background: "#060D26", fontFamily: "'Segoe UI', system-ui, sans-serif", color: "white", boxSizing: "border-box" },
  hero: { background: "linear-gradient(135deg, #0A1535 0%, #131F4D 50%, #1E2D63 100%)", padding: "36px 40px 30px", borderBottom: "1px solid rgba(255,255,255,0.06)" },
  body: { padding: "32px 40px", width: "100%", boxSizing: "border-box" },
  card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: "20px 22px" },
  th: { padding: "10px 14px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: 0.8, borderBottom: "1px solid rgba(255,255,255,0.06)" },
  td: { padding: "13px 14px", fontSize: 13, color: "rgba(255,255,255,0.75)", borderBottom: "1px solid rgba(255,255,255,0.04)" },
};

export default function Dashboard() {
  return (
    <div style={S.page}>
      <Navbar />

      {/* Hero */}
      <div style={S.hero}>
        <div style={{ fontSize: 12, opacity: 0.5, marginBottom: 6, letterSpacing: 2, textTransform: "uppercase" }}>Fermentation Intelligence Platform</div>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 0.5 }}>Dashboard Overview</div>
        <div style={{ fontSize: 13, opacity: 0.45, marginTop: 6 }}>Live status of all fermentation activity · Updated automatically</div>
      </div>

      <div style={S.body}>
        {/* KPI CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(180px, 1fr))", gap: 16, marginBottom: 28, width: "100%" }}>
          {[
            { label: "Total Products", value: 4, icon: "🧫", color: "#60A5FA" },
            { label: "Total Batches", value: 4, icon: "🔬", color: "#38BDF8" },
            { label: "Running Batches", value: 1, icon: "⚙️", color: "#FBBF24" },
            { label: "Avg Yield %", value: avgYield + "%", icon: "📈", color: "#34D399" },
          ].map((s) => (
            <div key={s.label} style={{ ...S.card, borderTop: `3px solid ${s.color}` }}>
              <div style={{ fontSize: 22, marginBottom: 10 }}>{s.icon}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* BEST BATCH BANNER */}
        <div style={{
          background: "linear-gradient(135deg, #064E3B, #047857)",
          borderRadius: 14, padding: "18px 26px", marginBottom: 28,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 14, width: "100%", boxSizing: "border-box",
        }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.75, textTransform: "uppercase", letterSpacing: 1.2 }}>🏆 Best Performing Batch</div>
            <div style={{ fontSize: 24, fontWeight: 700, marginTop: 6 }}>{bestBatch.batch} &nbsp;·&nbsp; {bestBatch.yield}% Yield</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.12)", borderRadius: 10, padding: "10px 22px", textAlign: "center" }}>
            <div style={{ fontSize: 11, opacity: 0.75 }}>Batch Cost</div>
            <div style={{ fontSize: 19, fontWeight: 600 }}>₹{bestBatch.cost.toLocaleString()}</div>
          </div>
        </div>

        {/* CHARTS ROW */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28, width: "100%" }}>
          <div style={S.card}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#60A5FA", marginBottom: 16 }}>📊 Batch Yield Comparison</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={batchData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="batch" tick={{ fontSize: 12, fill: "rgba(255,255,255,0.5)" }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: "rgba(255,255,255,0.5)" }} />
                <Tooltip formatter={(v) => [v + "%", "Yield"]} contentStyle={{ background: "#0A1535", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                <Bar dataKey="yield" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={S.card}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#34D399", marginBottom: 16 }}>📈 Yield Trend (B001)</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "rgba(255,255,255,0.5)" }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "rgba(255,255,255,0.5)" }} />
                <Tooltip formatter={(v) => [v + "%", "Yield"]} contentStyle={{ background: "#0A1535", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                <Line type="monotone" dataKey="yield" stroke="#34D399" strokeWidth={2.5} dot={{ r: 4, fill: "#34D399" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* BATCH TABLE */}
        <div style={{ ...S.card, marginBottom: 28, padding: "20px 22px", overflowX: "auto" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#60A5FA", marginBottom: 16 }}>🧪 All Batches</div>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 500 }}>
            <thead>
              <tr>
                {["Batch ID", "Status", "Yield %", "Batch Cost", "Performance"].map(h => (
                  <th key={h} style={S.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: "B001", status: "Running", yield: 92, cost: "₹25,000" },
                { id: "B002", status: "Completed", yield: 95, cost: "₹22,000" },
                { id: "B003", status: "Failed", yield: 78, cost: "₹28,000" },
                { id: "B004", status: "Completed", yield: 88, cost: "₹24,000" },
              ].map((row) => {
                const statusColor = row.status === "Running" ? { bg: "rgba(59,130,246,0.15)", text: "#60A5FA" } : row.status === "Completed" ? { bg: "rgba(16,185,129,0.15)", text: "#34D399" } : { bg: "rgba(239,68,68,0.15)", text: "#F87171" };
                const perf = row.yield >= 90 ? { label: "Excellent", color: "#34D399" } : row.yield >= 80 ? { label: "Good", color: "#FBBF24" } : { label: "Poor", color: "#F87171" };
                return (
                  <tr key={row.id}>
                    <td style={{ ...S.td, fontWeight: 700, color: "white" }}>{row.id}</td>
                    <td style={S.td}>
                      <span style={{ background: statusColor.bg, color: statusColor.text, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{row.status}</span>
                    </td>
                    <td style={{ ...S.td, fontSize: 14, fontWeight: 700, color: "#60A5FA" }}>{row.yield}%</td>
                    <td style={S.td}>{row.cost}</td>
                    <td style={{ ...S.td, fontSize: 12, fontWeight: 600, color: perf.color }}>{perf.label}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ALERTS PREVIEW */}
        <div style={{ ...S.card, padding: "20px 22px" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#60A5FA", marginBottom: 14 }}>⚠️ Recent Alerts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: "⚠️", msg: "B003 — Temperature approaching upper limit (39.2°C)", time: "Today 14:32", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.25)", text: "#FBBF24" },
              { icon: "✅", msg: "B002 — Fermentation completed successfully. Yield: 95%", time: "Today 11:15", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.25)", text: "#34D399" },
              { icon: "🔵", msg: "B001 — Dissolved Oxygen stable at 85%", time: "Today 09:00", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.25)", text: "#60A5FA" },
            ].map((a, i) => (
              <div key={i} style={{ background: a.bg, border: `1px solid ${a.border}`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
                <div style={{ fontSize: 13, color: a.text }}>{a.icon} &nbsp;{a.msg}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", flexShrink: 0 }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}