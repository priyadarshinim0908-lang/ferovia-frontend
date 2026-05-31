import Navbar from "../components/Navbar";
import { useState } from "react";

const initialAlerts = [
  { id: 1, type: "warning", icon: "⚠️", title: "Temperature Approaching Upper Limit", message: "Batch B003 — Temperature reached 39.2°C. Optimal range is 35–38°C. Immediate action required.", batch: "B003", time: "Today 14:32", read: false },
  { id: 2, type: "success", icon: "✅", title: "Batch Completed Successfully", message: "Batch B002 completed with 95% yield — above target. Excellent fermentation run.", batch: "B002", time: "Today 11:15", read: false },
  { id: 3, type: "info", icon: "🔵", title: "Dissolved Oxygen Stable", message: "Batch B001 — Dissolved Oxygen maintained at 85%. All parameters within normal range.", batch: "B001", time: "Today 09:00", read: true },
  { id: 4, type: "danger", icon: "🔴", title: "Batch Failure Detected", message: "Batch B003 — Final yield 78%, below target of 90%. Review pH deviation (5.9) and temperature spike.", batch: "B003", time: "Yesterday 18:45", read: false },
  { id: 5, type: "warning", icon: "⚠️", title: "pH Deviation Alert", message: "Batch B003 — pH dropped to 5.9 during fermentation. Adjust buffer solution.", batch: "B003", time: "Yesterday 12:20", read: true },
  { id: 6, type: "info", icon: "🔵", title: "New Batch Started", message: "Batch B001 initiated by Priyadarshini. Parameters logged. Monitoring active.", batch: "B001", time: "2 days ago", read: true },
];

const typeStyle = {
  warning: { bg: "#FFFDE7", border: "#F9A825", text: "#795548", header: "#F57F17" },
  success: { bg: "#E8F5E9", border: "#43A047", text: "#2E7D32", header: "#2E7D32" },
  info: { bg: "#E3F2FD", border: "#1E88E5", text: "#1565C0", header: "#1565C0" },
  danger: { bg: "#FFEBEE", border: "#E53935", text: "#B71C1C", header: "#C62828" },
};

export default function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [filter, setFilter] = useState("all");

  const markRead = (id) => setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  const dismiss = (id) => setAlerts(alerts.filter(a => a.id !== id));
  const markAllRead = () => setAlerts(alerts.map(a => ({ ...a, read: true })));

  const filtered = filter === "all" ? alerts : filter === "unread" ? alerts.filter(a => !a.read) : alerts.filter(a => a.type === filter);
  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>⚠️ Alert Monitoring</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>{unreadCount} unread alerts · {alerts.length} total</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 900, margin: "0 auto" }}>

        {/* Summary */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 }}>
          {[
            { label: "Total", value: alerts.length, color: "#1a237e", bg: "#E8EAF6" },
            { label: "Unread", value: unreadCount, color: "#C62828", bg: "#FFEBEE" },
            { label: "Warnings", value: alerts.filter(a=>a.type==="warning").length, color: "#E65100", bg: "#FFF3E0" },
            { label: "Critical", value: alerts.filter(a=>a.type==="danger").length, color: "#B71C1C", bg: "#FFCDD2" },
          ].map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 10, padding: "14px 16px", boxShadow: "0 2px 6px rgba(0,0,0,0.06)", borderTop: `3px solid ${s.color}` }}>
              <div style={{ fontSize: 12, color: "#666" }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Filter + Mark all read */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["all", "unread", "warning", "danger", "success", "info"].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: "pointer", border: filter === f ? "none" : "1px solid #E0E0E0", background: filter === f ? "#1a237e" : "white", color: filter === f ? "white" : "#555" }}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <button onClick={markAllRead} style={{ padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 500, cursor: "pointer", border: "1px solid #2E7D32", background: "white", color: "#2E7D32" }}>
            ✓ Mark all read
          </button>
        </div>

        {/* Alerts List */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "40px", color: "#999", background: "white", borderRadius: 14 }}>No alerts found.</div>
          )}
          {filtered.map(a => {
            const s = typeStyle[a.type];
            return (
              <div key={a.id} style={{ background: a.read ? "white" : s.bg, border: `1px solid ${s.border}`, borderRadius: 14, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", opacity: a.read ? 0.75 : 1 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                      <span style={{ fontSize: 18 }}>{a.icon}</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: s.header }}>{a.title}</span>
                      {!a.read && <span style={{ fontSize: 10, background: s.header, color: "white", padding: "2px 8px", borderRadius: 10, fontWeight: 600 }}>NEW</span>}
                    </div>
                    <div style={{ fontSize: 13, color: "#555", lineHeight: 1.6, marginBottom: 8 }}>{a.message}</div>
                    <div style={{ display: "flex", gap: 12, fontSize: 11, color: "#888" }}>
                      <span>📦 {a.batch}</span>
                      <span>🕐 {a.time}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                    {!a.read && (
                      <button onClick={() => markRead(a.id)} style={{ background: "#E8F5E9", color: "#2E7D32", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>✓ Read</button>
                    )}
                    <button onClick={() => dismiss(a.id)} style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>✕</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}