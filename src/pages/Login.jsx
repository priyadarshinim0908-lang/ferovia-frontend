import { useState } from "react";
import { useNavigate } from "react-router-dom";

const USERS = [
  { username: "admin", password: "admin123", role: "admin", name: "Dr. Priyadarshini", dept: "Lab Administration" },
  { username: "engineer1", password: "eng123", role: "user", name: "Ravi Kumar", dept: "Fermentation Unit" },
  { username: "operator1", password: "op123", role: "user", name: "Meena S.", dept: "Production Floor" },
];

export default function Login() {
  const [tab, setTab] = useState("admin");
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = () => {
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = USERS.find(u => u.username === form.username && u.password === form.password && u.role === tab);
      if (user) {
        localStorage.setItem("ferovia_user", JSON.stringify(user));
        navigate("/dashboard");
      } else {
        setError(tab === "admin" ? "Invalid admin credentials." : "Invalid operator credentials.");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0d1b4b 0%, #1a237e 50%, #283593 100%)", display: "flex", fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px", color: "white" }}>
        <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", opacity: 0.7, marginBottom: 12 }}>AI Fermentation Intelligence</div>
        <div style={{ fontSize: 52, fontWeight: 800, letterSpacing: 2, lineHeight: 1.1, marginBottom: 16 }}>FEROVIA</div>
        <div style={{ width: 60, height: 3, background: "#64B5F6", borderRadius: 2, marginBottom: 24 }}></div>
        <div style={{ fontSize: 16, opacity: 0.85, lineHeight: 1.8, maxWidth: 380 }}>
          Smart batch monitoring, AI yield prediction, and real-time fermentation intelligence for modern biotech laboratories.
        </div>
        <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { icon: "🧪", text: "Real-time batch parameter tracking" },
            { icon: "🤖", text: "AI-powered yield prediction engine" },
            { icon: "📊", text: "Instant analytics and PDF reports" },
            { icon: "⚠️", text: "Smart alerts and deviation monitoring" },
          ].map(f => (
            <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14, opacity: 0.85 }}>
              <span style={{ fontSize: 18 }}>{f.icon}</span>{f.text}
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: 460, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 48px", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(10px)" }}>
        <div style={{ width: "100%", background: "white", borderRadius: 24, padding: "40px 36px", boxShadow: "0 30px 80px rgba(0,0,0,0.4)" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, #1a237e, #3949AB)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 12px" }}>🧫</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#1a237e", letterSpacing: 1 }}>FEROVIA</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Sign in to continue</div>
          </div>
          <div style={{ display: "flex", background: "#F5F5F5", borderRadius: 12, padding: 4, marginBottom: 24 }}>
            {[
              { key: "admin", label: "👔 Admin", desc: "Lab Manager" },
              { key: "user", label: "⚙️ Operator", desc: "Lab Worker" },
            ].map(t => (
              <button key={t.key} onClick={() => { setTab(t.key); setError(""); setForm({ username: "", password: "" }); }}
                style={{ flex: 1, padding: "10px 8px", borderRadius: 10, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
                  background: tab === t.key ? "white" : "transparent",
                  color: tab === t.key ? "#1a237e" : "#888",
                  boxShadow: tab === t.key ? "0 2px 8px rgba(0,0,0,0.1)" : "none" }}>
                {t.label}
                <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.7, marginTop: 1 }}>{t.desc}</div>
              </button>
            ))}
          </div>
          <div style={{ background: tab === "admin" ? "#E8EAF6" : "#E3F2FD", borderRadius: 10, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: tab === "admin" ? "#3949AB" : "#1565C0" }}>
            {tab === "admin"
              ? "👔 Admin: Full access — manage users, view all batches, approve reports, configure system."
              : "⚙️ Operator: Log parameters, update batch status, view assigned batches."}
          </div>
          {[
            { label: "Username", key: "username", type: "text", placeholder: tab === "admin" ? "admin" : "engineer1 / operator1" },
            { label: "Password", key: "password", type: "password", placeholder: "Enter your password" },
          ].map(f => (
            <div key={f.key} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, fontWeight: 700, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                style={{ width: "100%", marginTop: 6, padding: "12px 14px", border: "1.5px solid #E0E0E0", borderRadius: 10, fontSize: 14, outline: "none", boxSizing: "border-box" }}
                onFocus={e => e.target.style.borderColor = "#3949AB"}
                onBlur={e => e.target.style.borderColor = "#E0E0E0"} />
            </div>
          ))}
          {error && (
            <div style={{ background: "#FFEBEE", border: "1px solid #EF9A9A", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#C62828", marginBottom: 16 }}>
              ❌ {error}
            </div>
          )}
          <button onClick={handleLogin} disabled={loading}
            style={{ width: "100%", padding: "14px", background: loading ? "#9E9E9E" : "linear-gradient(135deg, #1a237e, #3949AB)", color: "white", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginTop: 4 }}>
            {loading ? "Signing in..." : `Sign In as ${tab === "admin" ? "Admin" : "Operator"} →`}
          </button>
          <div style={{ marginTop: 20, background: "#F9FBE7", border: "1px solid #DCE775", borderRadius: 10, padding: "12px 14px", fontSize: 12 }}>
            <div style={{ fontWeight: 700, color: "#827717", marginBottom: 6 }}>🔑 Demo Credentials</div>
            <div style={{ color: "#555", lineHeight: 1.8 }}>
              <strong>Admin:</strong> admin / admin123<br />
              <strong>Operator 1:</strong> engineer1 / eng123<br />
              <strong>Operator 2:</strong> operator1 / op123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}