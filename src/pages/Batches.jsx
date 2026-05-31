import { useState } from "react";
import Navbar from "../components/Navbar";

const initialBatches = [
  { id: 1, batchId: "B001", product: "Enzyme A", status: "Running", startDate: "2026-05-30", endDate: "2026-05-31", yield: 92 },
  { id: 2, batchId: "B002", product: "Probiotic X", status: "Completed", startDate: "2026-05-28", endDate: "2026-05-29", yield: 95 },
  { id: 3, batchId: "B003", product: "Ethanol B", status: "Failed", startDate: "2026-05-25", endDate: "2026-05-27", yield: 78 },
];

export default function Batches() {
  const [batches, setBatches] = useState(initialBatches);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ batchId: "", product: "", status: "Running", startDate: "", endDate: "", yield: "" });

  const handleAdd = () => {
    if (!form.batchId || !form.product) return;
    setBatches([...batches, { ...form, id: Date.now(), yield: Number(form.yield) }]);
    setForm({ batchId: "", product: "", status: "Running", startDate: "", endDate: "", yield: "" });
    setShowForm(false);
  };

  const handleDelete = (id) => setBatches(batches.filter(b => b.id !== id));

  const statusStyle = (s) => s === "Running" ? { bg: "#E3F2FD", text: "#1565C0" } : s === "Completed" ? { bg: "#E8F5E9", text: "#2E7D32" } : { bg: "#FFEBEE", text: "#C62828" };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>Batch Monitoring</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>{batches.length} total batches · {batches.filter(b => b.status === "Running").length} running</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>

        {/* Summary cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Batches", value: batches.length, color: "#1a237e", bg: "#E8EAF6" },
            { label: "Running", value: batches.filter(b => b.status === "Running").length, color: "#1565C0", bg: "#E3F2FD" },
            { label: "Completed", value: batches.filter(b => b.status === "Completed").length, color: "#2E7D32", bg: "#E8F5E9" },
          ].map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 13, color: "#666" }}>{s.label}</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: s.color, marginTop: 4 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Add Button */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
          <button onClick={() => setShowForm(!showForm)} style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {showForm ? "✕ Cancel" : "+ New Batch"}
          </button>
        </div>

        {/* Add Form */}
        {showForm && (
          <div style={{ background: "white", borderRadius: 14, padding: "24px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "2px solid #E8EAF6" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 18 }}>➕ New Batch</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {[
                { label: "Batch ID", key: "batchId", placeholder: "e.g. B004" },
                { label: "Product Name", key: "product", placeholder: "e.g. Enzyme A" },
                { label: "Start Date", key: "startDate", placeholder: "2026-05-30", type: "date" },
                { label: "End Date", key: "endDate", placeholder: "2026-06-01", type: "date" },
                { label: "Yield %", key: "yield", placeholder: "e.g. 88" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                  <input
                    type={f.type || "text"}
                    placeholder={f.placeholder}
                    value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }}
                  />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                  style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                  <option>Running</option>
                  <option>Completed</option>
                  <option>Failed</option>
                </select>
              </div>
            </div>
            <button onClick={handleAdd} style={{ marginTop: 18, background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Save Batch
            </button>
          </div>
        )}

        {/* Table */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Batch ID", "Product", "Status", "Start Date", "End Date", "Yield %", "Actions"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {batches.map((b, i) => {
                const s = statusStyle(b.status);
                return (
                  <tr key={b.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{b.batchId}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{b.product}</td>
                    <td style={{ padding: "12px 14px" }}>
                      <span style={{ background: s.bg, color: s.text, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{b.status}</span>
                    </td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{b.startDate}</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{b.endDate || "—"}</td>
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: b.yield >= 90 ? "#2E7D32" : b.yield >= 80 ? "#E65100" : "#C62828" }}>{b.yield}%</td>
                    <td style={{ padding: "12px 14px" }}>
                      <button onClick={() => handleDelete(b.id)} style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Delete</button>
                    </td>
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