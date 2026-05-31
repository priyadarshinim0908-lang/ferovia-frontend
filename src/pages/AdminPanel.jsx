import Navbar from "../components/Navbar";
import { useState } from "react";

const initialUsers = [
  { id: 1, name: "Dr. Priyadarshini", username: "admin", role: "admin", dept: "Lab Administration", status: "Active", lastLogin: "Today 09:00" },
  { id: 2, name: "Ravi Kumar", username: "engineer1", role: "user", dept: "Fermentation Unit", status: "Active", lastLogin: "Today 08:45" },
  { id: 3, name: "Meena S.", username: "operator1", role: "user", dept: "Production Floor", status: "Active", lastLogin: "Yesterday" },
];

const systemStats = [
  { label: "Total Users", value: 3, icon: "👥", color: "#1a237e" },
  { label: "Active Batches", value: 1, icon: "🔬", color: "#E65100" },
  { label: "Total Batches", value: 4, icon: "📊", color: "#2E7D32" },
  { label: "System Status", value: "Online", icon: "🟢", color: "#2E7D32" },
];

export default function AdminPanel() {
  const [users, setUsers] = useState(initialUsers);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", username: "", password: "", role: "user", dept: "" });
  const [activeTab, setActiveTab] = useState("users");

  const handleAdd = () => {
    if (!form.name || !form.username) return;
    setUsers([...users, { ...form, id: Date.now(), status: "Active", lastLogin: "Never" }]);
    setForm({ name: "", username: "", password: "", role: "user", dept: "" });
    setShowForm(false);
  };

  const toggleStatus = (id) => setUsers(users.map(u => u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u));
  const deleteUser = (id) => setUsers(users.filter(u => u.id !== id));

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>⚙️ Admin Control Panel</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Manage users, monitor system, configure settings</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>

        {/* System Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
          {systemStats.map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 12, padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {[
            { key: "users", label: "👥 User Management" },
            { key: "permissions", label: "🔐 Permissions" },
            { key: "system", label: "⚙️ System Settings" },
          ].map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)}
              style={{ padding: "8px 20px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 500,
                background: activeTab === t.key ? "#1a237e" : "white",
                color: activeTab === t.key ? "white" : "#555",
                boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* USER MANAGEMENT TAB */}
        {activeTab === "users" && (
          <div>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
              <button onClick={() => setShowForm(!showForm)}
                style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 22px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                {showForm ? "✕ Cancel" : "+ Add User"}
              </button>
            </div>

            {showForm && (
              <div style={{ background: "white", borderRadius: 14, padding: "24px", marginBottom: 20, boxShadow: "0 2px 12px rgba(0,0,0,0.08)", border: "2px solid #E8EAF6" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>➕ Add New User</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  {[
                    { label: "Full Name", key: "name", placeholder: "e.g. Ravi Kumar" },
                    { label: "Username", key: "username", placeholder: "e.g. engineer2" },
                    { label: "Password", key: "password", placeholder: "Set password", type: "password" },
                    { label: "Department", key: "dept", placeholder: "e.g. Fermentation Unit" },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                      <input type={f.type || "text"} placeholder={f.placeholder} value={form[f.key]}
                        onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                        style={{ width: "100%", marginTop: 5, padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: 11, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>Role</label>
                    <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}
                      style={{ width: "100%", marginTop: 5, padding: "10px 12px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" }}>
                      <option value="user">⚙️ Operator</option>
                      <option value="admin">👔 Admin</option>
                    </select>
                  </div>
                </div>
                <button onClick={handleAdd} style={{ marginTop: 16, background: "#1a237e", color: "white", border: "none", borderRadius: 8, padding: "10px 28px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  Save User
                </button>
              </div>
            )}

            <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#E8EAF6" }}>
                    {["User", "Username", "Role", "Department", "Status", "Last Login", "Actions"].map(h => (
                      <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={u.id} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                      <td style={{ padding: "12px 14px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 34, height: 34, borderRadius: 50, background: u.role === "admin" ? "#E8EAF6" : "#E3F2FD", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                            {u.role === "admin" ? "👔" : "⚙️"}
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#1a237e" }}>{u.name}</div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#555", fontFamily: "monospace" }}>{u.username}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ background: u.role === "admin" ? "#E8EAF6" : "#E3F2FD", color: u.role === "admin" ? "#1a237e" : "#1565C0", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                          {u.role === "admin" ? "ADMIN" : "OPERATOR"}
                        </span>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{u.dept}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <span style={{ background: u.status === "Active" ? "#E8F5E9" : "#FFEBEE", color: u.status === "Active" ? "#2E7D32" : "#C62828", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>
                          {u.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px 14px", fontSize: 12, color: "#888" }}>{u.lastLogin}</td>
                      <td style={{ padding: "12px 14px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => toggleStatus(u.id)}
                            style={{ background: u.status === "Active" ? "#FAEEDA" : "#EAF3DE", color: u.status === "Active" ? "#854F0B" : "#3B6D11", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>
                            {u.status === "Active" ? "Disable" : "Enable"}
                          </button>
                          {u.username !== "admin" && (
                            <button onClick={() => deleteUser(u.id)}
                              style={{ background: "#FFEBEE", color: "#C62828", border: "none", borderRadius: 6, padding: "4px 10px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>
                              Delete
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PERMISSIONS TAB */}
        {activeTab === "permissions" && (
          <div style={{ background: "white", borderRadius: 14, padding: "24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 20 }}>🔐 Role Permission Matrix</div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#E8EAF6" }}>
                  <th style={{ padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>Feature / Page</th>
                  <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "#1a237e" }}>👔 Admin</th>
                  <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 12, fontWeight: 600, color: "#1565C0" }}>⚙️ Operator</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Dashboard — View Stats & Charts", true, true],
                  ["Batches — View All Batches", true, true],
                  ["Batches — Create New Batch", true, true],
                  ["Batches — Delete Batch", true, false],
                  ["Parameters — Log Parameters", true, true],
                  ["Parameters — Delete Parameters", true, false],
                  ["Yield Analytics — View Charts", true, true],
                  ["AI Prediction — Use Tool", true, true],
                  ["Alerts — View All Alerts", true, true],
                  ["Alerts — Dismiss Alerts", true, false],
                  ["Products — View Products", true, false],
                  ["Products — Add/Delete Products", true, false],
                  ["Reports — Download Batch Report", true, false],
                  ["Reports — Download Monthly Report", true, false],
                  ["Admin Panel — User Management", true, false],
                  ["Admin Panel — System Settings", true, false],
                ].map(([feature, admin, op], i) => (
                  <tr key={i} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "11px 16px", fontSize: 13, color: "#444" }}>{feature}</td>
                    <td style={{ padding: "11px 16px", textAlign: "center", fontSize: 16 }}>{admin ? "✅" : "❌"}</td>
                    <td style={{ padding: "11px 16px", textAlign: "center", fontSize: 16 }}>{op ? "✅" : "❌"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* SYSTEM SETTINGS TAB */}
        {activeTab === "system" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {[
              { title: "🏭 Lab Name", value: "FEROVIA Biotech Lab", desc: "Organization display name" },
              { title: "📍 Location", value: "Chennai, Tamil Nadu, India", desc: "Lab location" },
              { title: "📋 GMP Standard", value: "WHO-GMP 2024", desc: "Compliance standard in use" },
              { title: "🎯 Default Target Yield", value: "90%", desc: "Default yield target for new batches" },
              { title: "⚠️ Alert Threshold — pH", value: "6.5 – 7.2", desc: "Alert triggers outside this range" },
              { title: "🌡️ Alert Threshold — Temp", value: "35 – 38°C", desc: "Alert triggers outside this range" },
            ].map(s => (
              <div key={s.title} style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1a237e", marginBottom: 6 }}>{s.title}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: "#333", marginBottom: 4 }}>{s.value}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{s.desc}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}