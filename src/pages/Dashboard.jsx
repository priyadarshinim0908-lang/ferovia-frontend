import Navbar from "../components/Navbar";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line
} from "recharts";
import { useState } from "react";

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

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("bar");

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1a237e 0%, #283593 60%, #3949ab 100%)", color: "white", padding: "32px 40px 28px" }}>
        <div style={{ fontSize: 13, opacity: 0.7, marginBottom: 4, letterSpacing: 2, textTransform: "uppercase" }}>Fermentation Intelligence Platform</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: 1 }}>FEROVIA</div>
        <div style={{ fontSize: 14, opacity: 0.75, marginTop: 4 }}>Dashboard Overview · May 2026</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>

        {/* STAT CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
          {[
            { label: "Total Products", value: 4, icon: "🧫", color: "#1a237e", bg: "#E8EAF6" },
            { label: "Total Batches", value: 4, icon: "🔬", color: "#1565C0", bg: "#E3F2FD" },
            { label: "Running Batches", value: 1, icon: "⚙️", color: "#E65100", bg: "#FFF3E0" },
            { label: "Avg Yield %", value: avgYield + "%", icon: "📈", color: "#2E7D32", bg: "#E8F5E9" },
          ].map((s) => (
            <div key={s.label} style={{ background: "white", borderRadius: 14, padding: "20px 22px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", borderTop: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 13, color: "#666", marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* BEST BATCH BANNER */}
        <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)", color: "white", borderRadius: 14, padding: "16px 24px", marginBottom: 28, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, opacity: 0.8, textTransform: "uppercase", letterSpacing: 1 }}>🏆 Best Performing Batch</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4 }}>{bestBatch.batch} &nbsp;·&nbsp; {bestBatch.yield}% Yield</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "10px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 12, opacity: 0.8 }}>Batch Cost</div>
            <div style={{ fontSize: 18, fontWeight: 600 }}>₹{bestBatch.cost.toLocaleString()}</div>
          </div>
        </div>

        {/* CHARTS ROW */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 28 }}>

          {/* BAR CHART */}
          <div style={{ background: "white", borderRadius: 14, padding: "20px 20px 12px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>📊 Batch Yield Comparison</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={batchData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="batch" tick={{ fontSize: 12 }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => [v + "%", "Yield"]} />
                <Bar dataKey="yield" fill="#3949AB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* LINE CHART */}
          <div style={{ background: "white", borderRadius: 14, padding: "20px 20px 12px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>📈 Yield Trend (B001)</div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v) => [v + "%", "Yield"]} />
                <Line type="monotone" dataKey="yield" stroke="#2E7D32" strokeWidth={2.5} dot={{ r: 4, fill: "#2E7D32" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* BATCH TABLE */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", marginBottom: 28 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>🧪 All Batches</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Batch ID", "Status", "Yield %", "Batch Cost", "Performance"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { id: "B001", status: "Running", yield: 92, cost: "₹25,000" },
                { id: "B002", status: "Completed", yield: 95, cost: "₹22,000" },
                { id: "B003", status: "Failed", yield: 78, cost: "₹28,000" },
                { id: "B004", status: "Completed", yield: 88, cost: "₹24,000" },
              ].map((row, i) => {
                const statusColor = row.status === "Running" ? { bg: "#E3F2FD", text: "#1565C0" } : row.status === "Completed" ? { bg: "#E8F5E9", text: "#2E7D32" } : { bg: "#FFEBEE", text: "#C62828" };
                const perf = row.yield >= 90 ? { label: "Excellent", color: "#2E7D32" } : row.yield >= 80 ? { label: "Good", color: "#E65100" } : { label: "Poor", color: "#C62828" };
                return (
                  <tr key={row.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600 }}>{row.id}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: statusColor.bg, color: statusColor.text, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{row.status}</span>
                    </td>
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: "#1a237e" }}>{row.yield}%</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{row.cost}</td>
                    <td style={{ padding: "12px 14px", fontSize: 12, fontWeight: 600, color: perf.color }}>{perf.label}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* ALERTS PREVIEW */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 14 }}>⚠️ Recent Alerts</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { icon: "⚠️", msg: "B003 — Temperature approaching upper limit (39.2°C)", time: "Today 14:32", bg: "#FFFDE7", border: "#F9A825", text: "#795548" },
              { icon: "✅", msg: "B002 — Fermentation completed successfully. Yield: 95%", time: "Today 11:15", bg: "#E8F5E9", border: "#43A047", text: "#2E7D32" },
              { icon: "🔵", msg: "B001 — Dissolved Oxygen stable at 85%", time: "Today 09:00", bg: "#E3F2FD", border: "#1E88E5", text: "#1565C0" },
            ].map((a, i) => (
              <div key={i} style={{ background: a.bg, border: `1px solid ${a.border}`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                <div style={{ fontSize: 13, color: a.text }}>{a.icon} &nbsp;{a.msg}</div>
                <div style={{ fontSize: 11, color: "#999", flexShrink: 0 }}>{a.time}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}