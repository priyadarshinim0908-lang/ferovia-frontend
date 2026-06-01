import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

function getToken() { return localStorage.getItem("access_token"); }

function loadLocal() {
  try { return JSON.parse(localStorage.getItem("ferovia_products") || "[]"); } 
  catch { return []; }
}
function saveLocal(data) { localStorage.setItem("ferovia_products", JSON.stringify(data)); }

export default function Products() {
  const [products, setProducts] = useState(loadLocal());
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", organism: "", target_yield: "" });
  const [error, setError] = useState("");

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API}/products/`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
      setProducts(res.data);
      saveLocal(res.data);
    } catch {
      setProducts(loadLocal());
    }
  };

  const handleAdd = async () => {
    if (!form.name || !form.category) return;
    const newProduct = { 
      id: Date.now(), ...form, 
      target_yield: Number(form.target_yield), 
      status: "Active" 
    };
    try {
      const res = await axios.post(`${API}/products/`, 
        { ...form, target_yield: Number(form.target_yield), yield_unit: "%" },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );
      const updated = [...products, res.data];
      setProducts(updated);
      saveLocal(updated);
    } catch {
      const updated = [...products, newProduct];
      setProducts(updated);
      saveLocal(updated);
    }
    setForm({ name: "", category: "", organism: "", target_yield: "" });
    setShowForm(false);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/products/${id}/`, {
        headers: { Authorization: `Bearer ${getToken()}` }
      });
    } catch {}
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    saveLocal(updated);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>Product Management</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>{products.length} products registered</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1000, margin: "0 auto" }}>
        {error && <div style={{ background: "#FFEBEE", color: "#C62828", padding: "10px 16px", borderRadius: 8, marginBottom: 16 }}>❌ {error}</div>}

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 20 }}>
          <button onClick={() => setShowForm(!showForm)} style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {showForm ? "✕ Cancel" : "+ Add Product"}
          </button>
        </div>

        {showForm && (
          <div style={{ background: "white", borderRadius: 14, padding: "24px", marginBottom: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "2px solid #E8EAF6" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 18 }}>➕ New Product</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Product Name", key: "name", placeholder: "e.g. Enzyme A" },
                { label: "Category", key: "category", placeholder: "e.g. Industrial Enzyme" },
                { label: "Organism Used", key: "organism", placeholder: "e.g. Aspergillus niger" },
                { label: "Target Yield (%)", key: "target_yield", placeholder: "e.g. 90" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                  <input placeholder={f.placeholder} value={form[f.key]}
                    onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    style={{ width: "100%", marginTop: 6, padding: "10px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
            </div>
            <button onClick={handleAdd} style={{ marginTop: 18, background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Save Product
            </button>
          </div>
        )}

        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Product Name", "Category", "Organism", "Target Yield", "Status", "Actions"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 600, color: "#1a237e" }}>{p.name}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{p.category}</td>
                  <td style={{ padding: "12px 14px", fontSize: 12, color: "#777", fontStyle: "italic" }}>{p.organism}</td>
                  <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#2E7D32" }}>{p.target_yield}%</td>
                  <td style={{ padding: "12px 14px" }}>
                    <span style={{ background: "#E8F5E9", color: "#2E7D32", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{p.status || "Active"}</span>
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <button onClick={() => handleDelete(p.id)} style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "4px 12px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Delete</button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} style={{ textAlign: "center", padding: 40, color: "#aaa" }}>No products yet. Add your first product!</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}