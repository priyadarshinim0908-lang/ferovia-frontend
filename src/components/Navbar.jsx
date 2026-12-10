import { useNavigate, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { path: "/dashboard",          label: "Dashboard",          icon: "🏠", desc: "Overview" },
  { path: "/batch-management",   label: "Batch Management",   icon: "🧪", desc: "Products & Batches" },
  { path: "/process-monitoring", label: "Process Monitoring", icon: "⚙️", desc: "Health & Parameters" },
  { path: "/ai-intelligence",    label: "AI Intelligence",    icon: "🤖", desc: "AFIE & Simulator" },
  { path: "/analytics",          label: "Analytics",          icon: "📊", desc: "Yield & Digital Twin" },
  { path: "/tracker",            label: "Process Tracker",    icon: "📋", desc: "Timeline" },
];

const ADMIN_EXTRA = [
  { path: "/report",  label: "Reports",     icon: "📄", desc: "Export" },
  { path: "/admin",   label: "Admin Panel", icon: "🛡️", desc: "Settings" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const userRaw = localStorage.getItem("ferovia_user");
  const user = userRaw ? JSON.parse(userRaw) : null;
  const isAdmin = user?.role === "admin";

  const links = isAdmin ? [...NAV_LINKS, ...ADMIN_EXTRA] : NAV_LINKS;

  const handleLogout = () => {
    localStorage.removeItem("ferovia_user");
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/");
  };

  return (
    <nav style={{
      background: "#0A0F2E",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      position: "sticky",
      top: 0,
      zIndex: 100,
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      width: "100%",
      boxSizing: "border-box",
    }}>
      {/* TOP BAR */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: 56,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        {/* LOGO */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}>
          <div style={{
            width: 34, height: 34,
            background: "linear-gradient(135deg, #2563EB, #0EA5E9)",
            borderRadius: 9, display: "flex", alignItems: "center",
            justifyContent: "center", fontSize: 17, flexShrink: 0,
            boxShadow: "0 0 12px rgba(37,99,235,0.4)"
          }}>🧫</div>
          <div>
            <div style={{ color: "white", fontWeight: 700, fontSize: 15, letterSpacing: 1.5 }}>FEROVIA</div>
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 9, letterSpacing: 2, textTransform: "uppercase" }}>
              Fermentation Intelligence Platform
            </div>
          </div>
        </div>

        {/* USER + LOGOUT */}
        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "white", fontSize: 13, fontWeight: 600 }}>{user.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end", marginTop: 2 }}>
                <span style={{
                  background: isAdmin ? "linear-gradient(135deg,#2563EB,#1D4ED8)" : "linear-gradient(135deg,#0D9488,#0891B2)",
                  padding: "2px 10px", borderRadius: 20,
                  fontSize: 10, fontWeight: 700, color: "white", letterSpacing: 0.5
                }}>
                  {isAdmin ? "ADMIN" : "LAB OPERATOR"}
                </span>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>{user.dept}</span>
              </div>
            </div>
            <button onClick={handleLogout} style={{
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.7)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 8, padding: "7px 16px",
              fontSize: 12, cursor: "pointer", fontWeight: 500,
              transition: "all 0.15s",
            }}
              onMouseEnter={e => e.target.style.background = "rgba(255,255,255,0.12)"}
              onMouseLeave={e => e.target.style.background = "rgba(255,255,255,0.06)"}
            >Sign Out</button>
          </div>
        )}
      </div>

      {/* NAV LINKS */}
      <div style={{
        display: "flex",
        padding: "0 24px",
        overflowX: "auto",
        scrollbarWidth: "none",
        gap: 2,
      }}>
        {links.map(l => {
          const isActive = location.pathname === l.path;
          return (
            <button
              key={l.path}
              onClick={() => navigate(l.path)}
              title={l.desc}
              style={{
                display: "flex", alignItems: "center", gap: 7,
                padding: "13px 16px",
                border: "none", cursor: "pointer",
                fontSize: 12.5, fontWeight: isActive ? 600 : 400,
                whiteSpace: "nowrap", background: "transparent",
                color: isActive ? "white" : "rgba(255,255,255,0.5)",
                borderBottom: isActive ? "2px solid #38BDF8" : "2px solid transparent",
                transition: "all 0.15s",
                position: "relative",
              }}
              onMouseEnter={e => {
                if (!isActive) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.85)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }
              }}
              onMouseLeave={e => {
                if (!isActive) {
                  e.currentTarget.style.color = "rgba(255,255,255,0.5)";
                  e.currentTarget.style.background = "transparent";
                }
              }}
            >
              <span style={{ fontSize: 15 }}>{l.icon}</span>
              {l.label}
              {isActive && (
                <span style={{
                  position: "absolute", bottom: 0, left: "50%",
                  transform: "translateX(-50%)",
                  width: 4, height: 4, borderRadius: "50%",
                  background: "#38BDF8",
                }} />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}