import { useState } from "react";
import Navbar from "../components/Navbar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter } from "recharts";

const generateScenarios = (base) => {
  const scenarios = [];
  for (let i = 0; i < 50; i++) {
    const phVar = (Math.random() * 1.4 - 0.7).toFixed(1);
    const tempVar = (Math.random() * 6 - 3).toFixed(1);
    const inocVar = (Math.random() * 6 - 3).toFixed(1);
    const doVar = (Math.random() * 20 - 10).toFixed(1);
    const rpmVar = (Math.random() * 100 - 50).toFixed(0);

    const pH = Math.min(8, Math.max(5, parseFloat(base.ph) + parseFloat(phVar)));
    const temp = Math.min(42, Math.max(28, parseFloat(base.temp) + parseFloat(tempVar)));
    const inoculum = Math.min(12, Math.max(1, parseFloat(base.inoculum) + parseFloat(inocVar)));
    const doLevel = Math.min(100, Math.max(50, parseFloat(base.do2) + parseFloat(doVar)));
    const rpm = Math.min(350, Math.max(100, parseFloat(base.rpm) + parseFloat(rpmVar)));

    let yieldScore = 40;
    if (pH >= 6.5 && pH <= 7.2) yieldScore += 22;
    else if (pH >= 6.0 && pH <= 7.5) yieldScore += 12;
    if (temp >= 35 && temp <= 38) yieldScore += 18;
    else if (temp >= 32 && temp <= 40) yieldScore += 9;
    if (inoculum >= 3 && inoculum <= 7) yieldScore += 12;
    else if (inoculum >= 2 && inoculum <= 9) yieldScore += 6;
    if (doLevel >= 75 && doLevel <= 90) yieldScore += 8;
    if (rpm >= 180 && rpm <= 240) yieldScore += 6;
    yieldScore = Math.min(97, yieldScore + Math.random() * 4);

    const cost = Math.round(18000 + (100 - yieldScore) * 200 + Math.random() * 3000);
    const energy = Math.round(45 + (100 - yieldScore) * 0.8 + Math.random() * 15);
    const time = Math.round(40 + (100 - yieldScore) * 0.5 + Math.random() * 10);

    scenarios.push({
      id: i + 1,
      ph: pH.toFixed(1),
      temp: temp.toFixed(1),
      inoculum: inoculum.toFixed(1),
      do2: doLevel.toFixed(1),
      rpm: parseInt(rpm),
      yield: yieldScore.toFixed(1),
      cost,
      energy,
      time,
      score: parseFloat(yieldScore.toFixed(1)),
    });
  }
  return scenarios.sort((a, b) => b.score - a.score);
};

export default function YieldSimulator() {
  const [form, setForm] = useState({ ph: "6.8", temp: "37", inoculum: "5", do2: "85", rpm: "200" });
  const [scenarios, setScenarios] = useState([]);
  const [selected, setSelected] = useState(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  const handleSimulate = () => {
    setRunning(true);
    setDone(false);
    setScenarios([]);
    setSelected(null);
    setTimeout(() => {
      const results = generateScenarios(form);
      setScenarios(results);
      setSelected(results[0]);
      setRunning(false);
      setDone(true);
    }, 2000);
  };

  const best = scenarios[0];
  const fields = [
    { label: "pH", key: "ph", hint: "6.5–7.2" },
    { label: "Temperature °C", key: "temp", hint: "35–38" },
    { label: "Inoculum %", key: "inoculum", hint: "3–7" },
    { label: "Dissolved O2 %", key: "do2", hint: "70–90" },
    { label: "Agitation RPM", key: "rpm", hint: "150–250" },
  ];

  const top10 = scenarios.slice(0, 10);

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #0d1b4b, #1a237e, #283593)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 3, textTransform: "uppercase" }}>FEROVIA · AFIE</div>
        <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4, letterSpacing: 1 }}>🔬 Yield Improvement Simulator</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 4 }}>Multi-Objective Adaptive Fermentation Optimization · 50 AI-Generated Scenarios</div>
        <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
          {["Patent-Pending AFIE Engine", "Multi-Objective Optimization", "Real-time Scenario Analysis", "Cost + Energy + Yield"].map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.15)", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>{t}</span>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1200, margin: "0 auto" }}>

        {/* INPUT */}
        <div style={{ background: "white", borderRadius: 16, padding: "28px 32px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e", marginBottom: 4 }}>⚙️ Enter Current Fermentation Parameters</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 20 }}>AFIE will generate 50 optimized scenarios and rank them by multi-objective performance</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}>
            {fields.map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 11, fontWeight: 700, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                <input type="number" value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: "100%", marginTop: 6, padding: "11px 14px", border: "1.5px solid #E0E0E0", borderRadius: 10, fontSize: 14, outline: "none", boxSizing: "border-box" }}
                  onFocus={e => e.target.style.borderColor = "#3949AB"}
                  onBlur={e => e.target.style.borderColor = "#E0E0E0"} />
                <div style={{ fontSize: 11, color: "#888", marginTop: 3 }}>Optimal: {f.hint}</div>
              </div>
            ))}
          </div>
          <button onClick={handleSimulate} disabled={running}
            style={{ marginTop: 24, background: running ? "#9E9E9E" : "linear-gradient(135deg, #0d1b4b, #3949AB)", color: "white", border: "none", borderRadius: 12, padding: "14px 48px", fontSize: 15, fontWeight: 700, cursor: running ? "not-allowed" : "pointer", width: "100%", letterSpacing: 0.5 }}>
            {running ? "⚡ AFIE Engine Running — Simulating 50 Scenarios..." : "🚀 Run AFIE Optimizer — Generate 50 Scenarios"}
          </button>
        </div>

        {/* RESULTS */}
        {done && best && (
          <>
            {/* BEST SCENARIO BANNER */}
            <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32, #388E3C)", color: "white", borderRadius: 16, padding: "24px 32px", marginBottom: 24, boxShadow: "0 4px 20px rgba(46,125,50,0.3)" }}>
              <div style={{ fontSize: 11, opacity: 0.8, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>🏆 AFIE Best Recommendation — Scenario #{best.id}</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 16 }}>Optimal Parameters for Maximum Performance</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginBottom: 16 }}>
                {[
                  { label: "pH", val: best.ph },
                  { label: "Temperature", val: best.temp + "°C" },
                  { label: "Inoculum", val: best.inoculum + "%" },
                  { label: "Dissolved O2", val: best.do2 + "%" },
                  { label: "Agitation", val: best.rpm + " RPM" },
                ].map(p => (
                  <div key={p.label} style={{ background: "rgba(255,255,255,0.18)", borderRadius: 10, padding: "12px", textAlign: "center" }}>
                    <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4 }}>{p.label}</div>
                    <div style={{ fontSize: 20, fontWeight: 800 }}>{p.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                {[
                  { icon: "📈", label: "Predicted Yield", val: best.yield + "%" },
                  { icon: "💰", label: "Production Cost", val: "₹" + best.cost.toLocaleString() },
                  { icon: "⚡", label: "Energy (kWh)", val: best.energy },
                  { icon: "⏱️", label: "Fermentation Time", val: best.time + " hrs" },
                ].map(m => (
                  <div key={m.label} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 10, padding: "14px", textAlign: "center" }}>
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{m.icon}</div>
                    <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4 }}>{m.label}</div>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* CHART */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
              <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>📊 Top 10 Scenarios — Yield Comparison</div>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={top10}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="id" tickFormatter={v => `S${v}`} tick={{ fontSize: 11 }} />
                    <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={v => [v + "%", "Predicted Yield"]} labelFormatter={l => `Scenario ${l}`} />
                    <Bar dataKey="yield" radius={[4, 4, 0, 0]}
                      fill="#3949AB"
                      label={{ position: "top", fontSize: 10, formatter: v => v + "%" }} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e", marginBottom: 14 }}>💰 Top 10 Scenarios — Cost vs Yield</div>
                <ResponsiveContainer width="100%" height={220}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="yield" name="Yield %" type="number" domain={[70, 100]} tick={{ fontSize: 11 }} label={{ value: "Yield %", position: "bottom", fontSize: 11 }} />
                    <YAxis dataKey="cost" name="Cost ₹" tick={{ fontSize: 11 }} />
                    <Tooltip cursor={{ strokeDasharray: "3 3" }} formatter={(v, n) => [n === "Yield %" ? v + "%" : "₹" + v.toLocaleString(), n]} />
                    <Scatter data={top10} fill="#2E7D32" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* ALL SCENARIOS TABLE */}
            <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1a237e" }}>📋 All 50 Optimization Scenarios — Ranked by Yield</div>
                <div style={{ fontSize: 12, color: "#888" }}>Click any row to view details</div>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
                  <thead>
                    <tr style={{ background: "#E8EAF6" }}>
                      {["Rank", "pH", "Temp °C", "Inoculum %", "DO %", "RPM", "Yield %", "Cost ₹", "Energy kWh", "Time hrs", "Grade"].map(h => (
                        <th key={h} style={{ padding: "9px 12px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "#3949AB", whiteSpace: "nowrap" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {scenarios.map((s, i) => {
                      const isBest = i === 0;
                      const isSelected = selected?.id === s.id;
                      const grade = s.score >= 88 ? { l: "A+", c: "#2E7D32", bg: "#E8F5E9" } : s.score >= 80 ? { l: "A", c: "#1565C0", bg: "#E3F2FD" } : s.score >= 70 ? { l: "B", c: "#E65100", bg: "#FFF3E0" } : { l: "C", c: "#C62828", bg: "#FFEBEE" };
                      return (
                        <tr key={s.id} onClick={() => setSelected(s)} style={{ borderBottom: "1px solid #F5F5F5", background: isBest ? "#E8F5E9" : isSelected ? "#E8EAF6" : i % 2 === 0 ? "white" : "#FAFAFA", cursor: "pointer" }}>
                          <td style={{ padding: "9px 12px", fontSize: 12, fontWeight: 700, color: isBest ? "#2E7D32" : "#1a237e" }}>{isBest ? "🏆 1" : i + 1}</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, fontWeight: 600, color: s.ph >= 6.5 && s.ph <= 7.2 ? "#2E7D32" : "#C62828" }}>{s.ph}</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, fontWeight: 600, color: s.temp >= 35 && s.temp <= 38 ? "#2E7D32" : "#C62828" }}>{s.temp}</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>{s.inoculum}%</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>{s.do2}%</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>{s.rpm}</td>
                          <td style={{ padding: "9px 12px", fontSize: 13, fontWeight: 800, color: s.score >= 88 ? "#2E7D32" : s.score >= 78 ? "#E65100" : "#C62828" }}>{s.yield}%</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>₹{s.cost.toLocaleString()}</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>{s.energy}</td>
                          <td style={{ padding: "9px 12px", fontSize: 12, color: "#555" }}>{s.time}h</td>
                          <td style={{ padding: "9px 12px" }}><span style={{ background: grade.bg, color: grade.c, padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{grade.l}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}