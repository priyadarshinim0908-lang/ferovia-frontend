import Navbar from "../components/Navbar";
import { useState } from "react";

const stages = [
  { id: 1, name: "Media Preparation", icon: "🧪", desc: "Prepare nutrient broth with glucose, peptone, yeast extract", duration: "2 hrs", status: "completed", details: "pH adjusted to 7.0, glucose 20g/L, peptone 10g/L, yeast extract 5g/L" },
  { id: 2, name: "Media Sterilization", icon: "🔥", desc: "Autoclave at 121°C, 15 psi for 20 minutes", duration: "1.5 hrs", status: "completed", details: "Autoclave cycle complete. Sterility confirmed. Media cooled to 37°C." },
  { id: 3, name: "Inoculum Preparation", icon: "🦠", desc: "Prepare starter culture from working cell bank", duration: "12 hrs", status: "completed", details: "Seed flask inoculated. OD600 = 0.8. Viability > 95%." },
  { id: 4, name: "Fermenter Sterilization", icon: "⚗️", desc: "In-situ sterilization of fermenter vessel", duration: "2 hrs", status: "completed", details: "CIP + SIP complete. All sensors calibrated. Foam probe active." },
  { id: 5, name: "Inoculation", icon: "💉", desc: "Transfer inoculum to fermenter under sterile conditions", duration: "0.5 hrs", status: "completed", details: "Inoculum transferred. Initial OD600 = 0.1. pH 6.8, Temp 37°C." },
  { id: 6, name: "Lag Phase", icon: "⏳", desc: "Microbial adaptation to new environment", duration: "4–6 hrs", status: "completed", details: "Lag phase complete. Cells adapted. Growth initiation observed at hour 5." },
  { id: 7, name: "Exponential Growth Phase", icon: "📈", desc: "Rapid biomass accumulation", duration: "12–16 hrs", status: "active", details: "ACTIVE — Biomass doubling every 2.1 hrs. OD600 = 4.2. pH trending stable." },
  { id: 8, name: "Production Phase", icon: "🏭", desc: "Target product biosynthesis at maximum rate", duration: "16–20 hrs", status: "pending", details: "Waiting for growth phase completion. Feeding strategy: fed-batch at OD600 = 8.0" },
  { id: 9, name: "Harvesting", icon: "🌾", desc: "Cell harvest by centrifugation or filtration", duration: "3 hrs", status: "pending", details: "Planned: Continuous centrifuge at 8000 rpm. Target biomass: 15 g/L DW" },
  { id: 10, name: "Downstream Processing", icon: "🔬", desc: "Cell disruption and initial product isolation", duration: "4 hrs", status: "pending", details: "Homogenizer + ammonium sulfate precipitation planned" },
  { id: 11, name: "Quality Control", icon: "✅", desc: "Product purity and potency analysis", duration: "6 hrs", status: "pending", details: "HPLC analysis + bioassay + sterility testing planned" },
  { id: 12, name: "Batch Completion", icon: "🏆", desc: "Final yield calculation and batch record closure", duration: "2 hrs", status: "pending", details: "GMP batch record completion + QA sign-off + report generation" },
];

const statusColor = s => s === "completed" ? "#2E7D32" : s === "active" ? "#1565C0" : "#9E9E9E";
const statusBg = s => s === "completed" ? "#E8F5E9" : s === "active" ? "#E3F2FD" : "#F5F5F5";
const statusLabel = s => s === "completed" ? "✓ Done" : s === "active" ? "● Active" : "○ Pending";

export default function ProcessTracker() {
  const [selected, setSelected] = useState(stages[6]);
  const completed = stages.filter(s => s.status === "completed").length;
  const progress = Math.round((completed / stages.length) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #0d1b4b, #1a237e, #283593)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>FEROVIA · AFIE</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>⚙️ Process Lifecycle Tracker</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Batch B001 · Enzyme A · Aspergillus niger · Started 2026-05-30</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>

        {/* PROGRESS */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 28px", marginBottom: 24, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 10 }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e" }}>Overall Batch Progress</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Stage {completed} of {stages.length} · Currently in Exponential Growth Phase</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#1a237e" }}>{progress}%</div>
              <div style={{ fontSize: 12, color: "#888" }}>Complete</div>
            </div>
          </div>
          <div style={{ height: 12, background: "#E8EAF6", borderRadius: 6, overflow: "hidden" }}>
            <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #1a237e, #3949AB, #42A5F5)", borderRadius: 6, transition: "width 0.5s ease" }}></div>
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 12, flexWrap: "wrap" }}>
            {[
              { label: "Completed", val: completed, color: "#2E7D32" },
              { label: "Active", val: 1, color: "#1565C0" },
              { label: "Remaining", val: stages.length - completed - 1, color: "#9E9E9E" },
              { label: "Est. Completion", val: "~32 hrs", color: "#E65100" },
            ].map(s => (
              <div key={s.label} style={{ background: "#F5F5F5", borderRadius: 8, padding: "8px 14px" }}>
                <div style={{ fontSize: 11, color: "#888" }}>{s.label}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: s.color }}>{s.val}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "360px 1fr", gap: 20 }}>
          {/* TIMELINE */}
          <div style={{ background: "white", borderRadius: 14, padding: "20px 20px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", maxHeight: 620, overflowY: "auto" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📋 Process Timeline</div>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 2, background: "#E0E0E0" }}></div>
              {stages.map((s, i) => (
                <div key={s.id} onClick={() => setSelected(s)}
                  style={{ display: "flex", gap: 14, marginBottom: 12, cursor: "pointer", position: "relative" }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: statusBg(s.status), border: `3px solid ${statusColor(s.status)}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0, zIndex: 1, transition: "transform 0.2s", transform: selected?.id === s.id ? "scale(1.15)" : "scale(1)" }}>
                    {s.icon}
                  </div>
                  <div style={{ flex: 1, background: selected?.id === s.id ? "#E8EAF6" : "transparent", borderRadius: 8, padding: "6px 10px" }}>
                    <div style={{ fontSize: 13, fontWeight: selected?.id === s.id ? 700 : 500, color: s.status === "active" ? "#1565C0" : s.status === "completed" ? "#2E7D32" : "#666" }}>{s.name}</div>
                    <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{s.duration} · <span style={{ color: statusColor(s.status), fontWeight: 600 }}>{statusLabel(s.status)}</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DETAIL */}
          <div>
            {selected && (
              <div style={{ background: "white", borderRadius: 14, padding: "28px 28px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, background: statusBg(selected.status), border: `3px solid ${statusColor(selected.status)}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
                    {selected.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: "#1a237e" }}>Stage {selected.id} — {selected.name}</div>
                    <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
                      <span style={{ background: statusBg(selected.status), color: statusColor(selected.status), padding: "3px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>{statusLabel(selected.status)}</span>
                      <span style={{ background: "#F5F5F5", color: "#666", padding: "3px 12px", borderRadius: 20, fontSize: 12 }}>⏱ {selected.duration}</span>
                    </div>
                  </div>
                </div>
                <div style={{ background: "#F8F9FF", borderRadius: 10, padding: "16px 18px", marginBottom: 14 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#3949AB", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>Stage Description</div>
                  <div style={{ fontSize: 14, color: "#444", lineHeight: 1.7 }}>{selected.desc}</div>
                </div>
                <div style={{ background: selected.status === "active" ? "#E3F2FD" : selected.status === "completed" ? "#E8F5E9" : "#F5F5F5", borderRadius: 10, padding: "16px 18px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: statusColor(selected.status), marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {selected.status === "active" ? "Live Status" : selected.status === "completed" ? "Completion Record" : "Execution Plan"}
                  </div>
                  <div style={{ fontSize: 14, color: "#444", lineHeight: 1.7 }}>{selected.details}</div>
                </div>
                {selected.status === "active" && (
                  <div style={{ marginTop: 14, background: "linear-gradient(135deg, #1a237e, #3949AB)", borderRadius: 10, padding: "14px 18px", color: "white" }}>
                    <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 6 }}>🤖 AFIE Real-time Analysis</div>
                    <div style={{ fontSize: 13, lineHeight: 1.7 }}>Exponential growth proceeding normally. Biomass doubling time: 2.1 hrs. Predicted entry into production phase: 8 hours. No intervention required.</div>
                  </div>
                )}
              </div>
            )}

            {/* STAGE GRID */}
            <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📊 All Stages Overview</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {stages.map(s => (
                  <div key={s.id} onClick={() => setSelected(s)}
                    style={{ padding: "10px 12px", borderRadius: 8, background: statusBg(s.status), border: `1.5px solid ${statusColor(s.status)}30`, cursor: "pointer", textAlign: "center", opacity: selected?.id === s.id ? 1 : 0.85 }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: statusColor(s.status), lineHeight: 1.3 }}>{s.name}</div>
                    <div style={{ fontSize: 10, color: statusColor(s.status), marginTop: 3 }}>{statusLabel(s.status)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}