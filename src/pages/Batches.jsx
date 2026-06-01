import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getBatches, createBatch, deleteBatch, getProducts } from "../api";

export default function Batches() {
  const [batches, setBatches] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    batch_id: "", product: "", status: "Running",
    start_date: "", end_date: "", yield_value: "", batch_cost: ""
  });

  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    fetchBatches();
    fetchProducts();
  }, []);

  const fetchBatches = async () => {
    try {
      const res = await getBatches();
      setBatches(res.data);
      setError("");
    } catch (e) {
      setError("Could not load batches. Error: " + (e.response?.status || e.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch (e) {}
  };

  const handleAdd = async () => {
    if (!form.batch_id || !form.product) return;
    try {
      await createBatch({
        ...form,
        yield_value: form.yield_value ? parseFloat(form.yield_value) : null,
        batch_cost: form.batch_cost ? parseFloat(form.batch_cost) : null,
        end_date: form.end_date || null,
      });
      setForm({ batch_id: "", product: "", status: "Running", start_date: "", end_date: "", yield_value: "", batch_cost: "" });
      setShowForm(false);
      fetchBatches();
    } catch (e) {
      setError("Failed to save batch. Error: " + (e.response?.data ? JSON.stringify(e.response.data) : e.message));
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteBatch(id);
      fetchBatches();
    } catch (e) {
      setError("Failed to delete batch.");
    }
  };

  const statusStyle = s => s === "Running"
    ? { bg: "#E3F2FD", text: "#1565C0" }
    : s === "Completed"
    ? { bg: "#E8F5E9", text: "#2E7D32" }
    : { bg: "#FFEBEE", text: "#C62828" };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>🔬 Batch Monitoring</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>
          {batches.length} total batches · {batches.filter(b => b.status === "Running").length} running
        </div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>
        {error && (
          <div style={{ background: "#FFEBEE", border: "1px solid #EF9A9A", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "#C62828", marginBottom: 16 }}>
            ⚠️ {error}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Batches", value: batches.length, color: "#1a237e" },
            { label: "Running", value: batches.filter(b => b.status === "Running").length, color: "#1565C0" },
            { label: "Completed", value: batches.filter(b => b.status === "Completed").length, color: "#2E7D32" },
          ].map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 13, color: "#666" }}>{s.label}</div>
              <div style={{ fontSize: 30, fontWeight: 700, color: s.color, marginTop: 4 }}>{s.value}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
          <button onClick={() => setShowForm(!showForm)}
            style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {showForm ? "✕ Cancel" : "+ New Batch"}
          </button>
        </div>

        {showForm && (
          <div style={{ background: "white", borderRadius: 14, padding: "24px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "2px solid #E8EAF6" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 18 }}>➕ New Batch</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              {[
                { label: "Batch ID", key: "batch_id", placeholder: "e.g. B005" },
                { label: "Yield %", key: "yield_value", placeholder: "e.g. 88" },
                { label: "Batch Cost ₹", key: "batch_cost", placeholder: "e.g. 25000" },
                { label: "Start Date", key: "start_date", type: "date" },
                { label: "End Date", key: "end_date", type: "date" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase" }}>{f.label}</label>
                  <input type={f.type || "text"} placeholder={f.placeholder} value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase" }}>Product</label>
                <select value={form.product} onChange={e => setForm({ ...form, product: e.target.value })}
                  style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                  <option value="">Select product...</option>
                  {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase" }}>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                  style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                  <option>Running</option>
                  <option>Completed</option>
                  <option>Failed</option>
                </select>
              </div>
            </div>
            <button onClick={handleAdd}
              style={{ marginTop: 18, background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Save Batch
            </button>
          </div>
        )}

        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#888", fontSize: 14 }}>Loading batches...</div>
          ) : batches.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#888" }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔬</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>No batches yet</div>
              <div style={{ fontSize: 12, marginTop: 4 }}>Click "+ New Batch" to add your first batch</div>
            </div>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#E8EAF6" }}>
                  {["Batch ID", "Product", "Status", "Start Date", "End Date", "Yield %", isAdmin ? "Actions" : ""].map(h => (
                    <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {batches.map((b, i) => {
                  const s = statusStyle(b.status);
                  return (
                    <tr key={b.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                      <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{b.batch_id}</td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{b.product_name || b.product}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ background: s.bg, color: s.text, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{b.status}</span>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{b.start_date}</td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#666" }}>{b.end_date || "—"}</td>
                      <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: b.yield_value >= 90 ? "#2E7D32" : b.yield_value >= 80 ? "#E65100" : "#C62828" }}>
                        {b.yield_value ? b.yield_value + "%" : "—"}
                      </td>
                      {isAdmin && (
                        <td style={{ padding: "12px 14px" }}>
                          <button onClick={() => handleDelete(b.id)}
                            style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}