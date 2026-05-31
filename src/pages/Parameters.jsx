import Navbar from "../components/Navbar";
import { useState } from "react";

const initialParams = [
  { id: 1, batchId: "B001", ph: 6.8, temp: 37, inoculum: 5, hours: 48, rpm: 200, do2: 85, carbonSource: "Glucose", carbonConc: 20, nitrogenSource: "Ammonium sulfate", volume: 100 },
  { id: 2, batchId: "B002", ph: 7.0, temp: 36, inoculum: 5, hours: 48, rpm: 210, do2: 88, carbonSource: "Sucrose", carbonConc: 25, nitrogenSource: "Urea", volume: 150 },
  { id: 3, batchId: "B003", ph: 5.9, temp: 39, inoculum: 9, hours: 80, rpm: 180, do2: 70, carbonSource: "Starch", carbonConc: 30, nitrogenSource: "Peptone", volume: 200 },
  { id: 4, batchId: "B004", ph: 6.7, temp: 37, inoculum: 4, hours: 50, rpm: 200, do2: 83, carbonSource: "Glucose", carbonConc: 22, nitrogenSource: "Ammonium sulfate", volume: 100 },
];

const inRange = (val, min, max) => val >= min && val <= max;

export default function Parameters() {
  const [params, setParams] = useState(initialParams);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ batchId: "", ph: "", temp: "", inoculum: "", hours: "", rpm: "", do2: "", carbonSource: "", carbonConc: "", nitrogenSource: "", volume: "" });
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.role === "admin";

  const handleAdd = () => {
    if (!form.batchId) return;
    setParams([...params, { ...form, id: Date.now(), ph: +form.ph, temp: +form.temp, inoculum: +form.inoculum, hours: +form.hours, rpm: +form.rpm, do2: +form.do2, carbonConc: +form.carbonConc, volume: +form.volume }]);
    setForm({ batchId: "", ph: "", temp: "", inoculum: "", hours: "", rpm: "", do2: "", carbonSource: "", carbonConc: "", nitrogenSource: "", volume: "" });
    setShowForm(false);
  };

  const handleDelete = (id) => setParams(params.filter(p => p.id !== id));
  const cellColor = (ok) => ({ color: ok ? "#2E7D32" : "#C62828", fontWeight: 600 });

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>⚗️ Fermentation Parameters</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Monitor and log all batch parameters · Green = optimal, Red = deviation</div>
      </div>
      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ background: "#E8EAF6", borderRadius: 12, padding: "12px 20px", marginBottom: 20, display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#3949AB" }}>📋 Optimal Ranges:</span>
          {[["pH", "6.5–7.2"], ["Temp", "35–38°C"], ["Inoculum", "3–7%"], ["Hours", "24–72h"], ["RPM", "150–250"], ["DO", "70–90%"]].map(([k, v]) => (
            <span key={k} style={{ fontSize: 12, color: "#555" }}><strong style={{ color: "#1a237e" }}>{k}:</strong> {v}</span>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
          <button onClick={() => setShowForm(!showForm)} style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {showForm ? "✕ Cancel" : "+ Log Parameters"}
          </button>
        </div>
        {showForm && (
          <div style={{ background: "white", borderRadius: 14, padding: "24px", marginBottom: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "2px solid #E8EAF6" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>➕ Log New Parameters</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
              {[
                { label: "Batch ID", key: "batchId", placeholder: "e.g. B005", type: "text" },
                { label: "pH", key: "ph", placeholder: "e.g. 6.8" },
                { label: "Temperature °C", key: "temp", placeholder: "e.g. 37" },
                { label: "Inoculum %", key: "inoculum", placeholder: "e.g. 5" },
                { label: "Incubation Hours", key: "hours", placeholder: "e.g. 48" },
                { label: "Agitation RPM", key: "rpm", placeholder: "e.g. 200" },
                { label: "Dissolved O2 %", key: "do2", placeholder: "e.g. 85" },
                { label: "Carbon Source", key: "carbonSource", placeholder: "e.g. Glucose", type: "text" },
                { label: "Carbon Conc. (g/L)", key: "carbonConc", placeholder: "e.g. 20" },
                { label: "Nitrogen Source", key: "nitrogenSource", placeholder: "e.g. Ammonium sulfate", type: "text" },
                { label: "Volume (Litres)", key: "volume", placeholder: "e.g. 100" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                  <input type={f.type || "number"} placeholder={f.placeholder} value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{ width: "100%", marginTop: 5, padding: "9px 12px", border: "1.5px solid #E0E0E0", borderRadius: 7, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
            </div>
            <button onClick={handleAdd} style={{ marginTop: 16, background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Save Parameters</button>
          </div>
        )}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 900 }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Batch ID", "pH", "Temp (°C)", "Inoculum %", "Hours", "RPM", "DO %", "Carbon Source", "Conc (g/L)", "Nitrogen Source", "Volume (L)", "Status", isAdmin ? "Action" : ""].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#3949AB", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {params.map((p, i) => {
                const allOk = inRange(p.ph, 6.5, 7.2) && inRange(p.temp, 35, 38) && inRange(p.inoculum, 3, 7) && inRange(p.hours, 24, 72);
                return (
                  <tr key={p.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "11px 12px", fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{p.batchId}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.ph, 6.5, 7.2)) }}>{p.ph}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.temp, 35, 38)) }}>{p.temp}°C</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.inoculum, 3, 7)) }}>{p.inoculum}%</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.hours, 24, 72)) }}>{p.hours}h</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.rpm, 150, 250)) }}>{p.rpm}</td>
                    <td style={{ padding: "11px 12px", fontSize: 13, ...cellColor(inRange(p.do2, 70, 90)) }}>{p.do2}%</td>
                    <td style={{ padding: "11px 12px", fontSize: 12, color: "#555" }}>{p.carbonSource}</td>
                    <td style={{ padding: "11px 12px", fontSize: 12, color: "#555" }}>{p.carbonConc}</td>
                    <td style={{ padding: "11px 12px", fontSize: 12, color: "#555" }}>{p.nitrogenSource}</td>
                    <td style={{ padding: "11px 12px", fontSize: 12, color: "#555" }}>{p.volume} L</td>
                    <td style={{ padding: "11px 12px" }}>
                      <span style={{ background: allOk ? "#E8F5E9" : "#FFEBEE", color: allOk ? "#2E7D32" : "#C62828", padding: "3px 8px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>
                        {allOk ? "✅ Optimal" : "⚠️ Deviation"}
                      </span>
                    </td>
                    {isAdmin && (
                      <td style={{ padding: "11px 12px" }}>
                        <button onClick={() => handleDelete(p.id)} style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer" }}>Delete</button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}