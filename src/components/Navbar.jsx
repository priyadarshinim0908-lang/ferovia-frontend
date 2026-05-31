import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.role === "admin";
  const isOperator = user?.role === "user";

  const handleLogout = () => { localStorage.removeItem("ferovia_user"); navigate("/"); };

  const allLinks = [
    { path: "/dashboard", label: "Dashboard", icon: "🏠", roles: ["admin", "user"] },
    { path: "/health", label: "Health Engine", icon: "🏥", roles: ["admin", "user"] },
    { path: "/afie", label: "AFIE Center", icon: "🧠", roles: ["admin"] },
    { path: "/simulator", label: "Yield Simulator", icon: "🔬", roles: ["admin"] },
    { path: "/twin", label: "Digital Twin", icon: "🧫", roles: ["admin"] },
    { path: "/tracker", label: "Process Tracker", icon: "⚙️", roles: ["admin", "user"] },
    { path: "/batches", label: "Batches", icon: "📋", roles: ["admin", "user"] },
    { path: "/parameters", label: "Parameters", icon: "⚗️", roles: ["admin", "user"] },
    { path: "/yield", label: "Yield Analytics", icon: "📈", roles: ["admin", "user"] },
    { path: "/prediction", label: "AI Prediction", icon: "🤖", roles: ["admin", "user"] },
    { path: "/alerts", label: "Alerts", icon: "⚠️", roles: ["admin", "user"] },
    { path: "/products", label: "Products", icon: "🧬", roles: ["admin"] },
    { path: "/report", label: "Reports", icon: "📄", roles: ["admin"] },
    { path: "/admin", label: "Admin Panel", icon: "⚙️", roles: ["admin"] },
  ];

  const role = user?.role || "user";
  const links = allLinks.filter(l => l.roles.includes(role));

  return (
    <div style={{ background: "#0d1b4b", fontFamily: "'Segoe UI', sans-serif", position: "sticky", top: 0, zIndex: 100 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: "1px solid rgba(255,255,255,0.08)", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0" }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #3949AB, #64B5F6)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>🧫</div>
          <div>
            <div style={{ color: "white", fontWeight: 800, fontSize: 15, letterSpacing: 1 }}>FEROVIA <span style={{ fontSize: 11, fontWeight: 400, opacity: 0.6 }}>2.0</span></div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 8, letterSpacing: 1.5, textTransform: "uppercase" }}>AFIE — Adaptive Fermentation Intelligence</div>
          </div>
        </div>
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "white", fontSize: 12, fontWeight: 600 }}>{user.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end", marginTop: 2 }}>
                <span style={{ background: isAdmin ? "#3949AB" : "#1565C0", padding: "1px 8px", borderRadius: 10, fontSize: 10, fontWeight: 700, color: "white" }}>
                  {isAdmin ? "👔 ADMIN" : "⚙️ OPERATOR"}
                </span>
                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 10 }}>{user.dept}</span>
              </div>
            </div>
            <button onClick={handleLogout} style={{ background: "rgba(255,255,255,0.08)", color: "white", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "5px 12px", fontSize: 11, cursor: "pointer", fontWeight: 500 }}>Sign Out</button>
          </div>
        )}
      </div>
      <div style={{ display: "flex", padding: "0 12px", overflowX: "auto", scrollbarWidth: "none" }}>
        {links.map(l => {
          const isActive = location.pathname === l.path;
          const isAFIE = ["/afie", "/simulator", "/twin", "/health", "/tracker"].includes(l.path);
          return (
            <button key={l.path} onClick={() => navigate(l.path)}
              style={{ display: "flex", alignItems: "center", gap: 5, padding: "10px 12px", border: "none", cursor: "pointer", fontSize: 12, fontWeight: isActive ? 600 : 400, whiteSpace: "nowrap", background: "transparent",
                color: isActive ? "white" : isAFIE ? "rgba(100,181,246,0.8)" : "rgba(255,255,255,0.55)",
                borderBottom: isActive ? `2px solid ${isAFIE ? "#64B5F6" : "white"}` : "2px solid transparent" }}>
              <span>{l.icon}</span>{l.label}
              {isAFIE && !isActive && <span style={{ fontSize: 8, background: "#3949AB", color: "white", padding: "1px 5px", borderRadius: 8, marginLeft: 2, fontWeight: 700 }}>AI</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}