import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("ferovia_user");
    navigate("/");
  };

  const adminLinks = [
    { path: "/dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/health", label: "Health Engine", icon: "🏥" },
    { path: "/afie", label: "AFIE Center", icon: "🧠" },
    { path: "/simulator", label: "Yield Simulator", icon: "🔬" },
    { path: "/twin", label: "Digital Twin", icon: "🧫" },
    { path: "/tracker", label: "Process Tracker", icon: "⚙️" },
    { path: "/batches", label: "Batches", icon: "📋" },
    { path: "/parameters", label: "Parameters", icon: "⚗️" },
    { path: "/yield", label: "Yield Analytics", icon: "📈" },
    { path: "/prediction", label: "AI Prediction", icon: "🤖" },
    { path: "/alerts", label: "Alerts", icon: "⚠️" },
    { path: "/products", label: "Products", icon: "🧬" },
    { path: "/report", label: "Reports", icon: "📄" },
    { path: "/admin", label: "Admin Panel", icon: "⚙️" },
  ];

  const operatorLinks = [
    { path: "/dashboard", label: "Dashboard", icon: "🏠" },
    { path: "/health", label: "Health Engine", icon: "🏥" },
    { path: "/tracker", label: "Process Tracker", icon: "⚙️" },
    { path: "/batches", label: "Batches", icon: "📋" },
    { path: "/parameters", label: "Parameters", icon: "⚗️" },
    { path: "/yield", label: "Yield Analytics", icon: "📈" },
    { path: "/prediction", label: "AI Prediction", icon: "🤖" },
    { path: "/alerts", label: "Alerts", icon: "⚠️" },
  ];

  const links = isAdmin ? adminLinks : operatorLinks;

  return (
    <div style={{ background: "#0d1b4b", fontFamily: "'Segoe UI', sans-serif", position: "sticky", top: 0, zIndex: 100 }}>
      {/* TOP BAR */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        
        {/* LOGO */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0" }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #3949AB, #5C6BC0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
            🧫
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 16, letterSpacing: 1 }}>FEROVIA</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, letterSpacing: 2, textTransform: "uppercase" }}>
              Fermentation Intelligence Platform
            </div>
          </div>
        </div>

        {/* USER INFO */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "white", fontSize: 13, fontWeight: 600 }}>{user.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end", marginTop: 3 }}>
                <span style={{
                  background: isAdmin ? "#3949AB" : "#1565C0",
                  padding: "1px 10px", borderRadius: 10,
                  fontSize: 10, fontWeight: 700, color: "white"
                }}>
                  {isAdmin ? "ADMIN" : "OPERATOR"}
                </span>
                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 11 }}>{user.dept}</span>
              </div>
            </div>
            <button onClick={handleLogout} style={{
              background: "rgba(255,255,255,0.08)",
              color: "white",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 8, padding: "6px 14px",
              fontSize: 12, cursor: "pointer", fontWeight: 500
            }}>
              Sign Out
            </button>
          </div>
        )}
      </div>

      {/* NAV LINKS */}
      <div style={{ display: "flex", padding: "0 16px", overflowX: "auto", scrollbarWidth: "none" }}>
        {links.map(l => {
          const isActive = location.pathname === l.path;
          return (
            <button key={l.path} onClick={() => navigate(l.path)}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                padding: "11px 13px", border: "none", cursor: "pointer",
                fontSize: 12, fontWeight: isActive ? 600 : 400,
                whiteSpace: "nowrap", background: "transparent",
                color: isActive ? "white" : "rgba(255,255,255,0.55)",
                borderBottom: isActive ? "2px solid #64B5F6" : "2px solid transparent",
                transition: "all 0.15s"
              }}>
              <span style={{ fontSize: 14 }}>{l.icon}</span>
              {l.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}