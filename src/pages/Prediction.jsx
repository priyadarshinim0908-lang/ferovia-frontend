import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Prediction() {
  const [form, setForm] = useState({ ph: "", temp: "", inoculum: "", hours: "", rpm: "", do2: "", carbonSource: "Glucose", carbonConc: "", nitrogenSource: "Ammonium sulfate", volume: "" });
  const [result, setResult] = useState(null);

  const handlePredict = () => {
    const ph = parseFloat(form.ph);
    const temp = parseFloat(form.temp);
    const inoculum = parseFloat(form.inoculum);
    const hours = parseFloat(form.hours);
    const rpm = parseFloat(form.rpm);
    const do2 = parseFloat(form.do2);
    if (isNaN(ph) || isNaN(temp) || isNaN(inoculum) || isNaN(hours)) { alert("Please fill all required fields"); return; }

    let score = 40;
    if (ph >= 6.5 && ph <= 7.2) score += 20; else if (ph >= 6.0 && ph <= 7.5) score += 10;
    if (temp >= 35 && temp <= 38) score += 18; else if (temp >= 30 && temp <= 40) score += 8;
    if (inoculum >= 3 && inoculum <= 7) score += 12; else if (inoculum >= 1 && inoculum <= 10) score += 5;
    if (hours >= 24 && hours <= 72) score += 7;
    if (rpm >= 150 && rpm <= 250) score += 3;
    score = Math.min(score, 98);

    const productivity = form.volume ? (score * 0.01 * parseFloat(form.volume) / (hours || 48)).toFixed(2) : "N/A";
    const level = score >= 85 ? "Excellent" : score >= 70 ? "Good" : score >= 55 ? "Average" : "Poor";
    const color = score >= 85 ? "#2E7D32" : score >= 70 ? "#E65100" : score >= 55 ? "#F57F17" : "#C62828";
    const bg = score >= 85 ? "#E8F5E9" : score >= 70 ? "#FFF3E0" : score >= 55 ? "#FFFDE7" : "#FFEBEE";
    const advice = score >= 85 ? "✅ Optimal parameters. High yield batch expected. Proceed with confidence."
      : score >= 70 ? "⚡ Good parameters. Minor adjustments to pH or temperature may improve yield."
      : score >= 55 ? "⚠️ Suboptimal conditions. Adjust pH to 6.5–7.2 and temperature to 35–38°C."
      : "❌ Poor conditions. Do NOT proceed. Review all parameters carefully.";

    const recommendations = [];
    if (ph < 6.5 || ph > 7.2) recommendations.push(`pH ${ph} is outside optimal range (6.5–7.2). Adjust to 6.8.`);
    if (temp < 35 || temp > 38) recommendations.push(`Temperature ${temp}°C is outside optimal range (35–38°C).`);
    if (inoculum < 3 || inoculum > 7) recommendations.push(`Inoculum ${inoculum}% should be between 3–7%.`);
    if (hours < 24 || hours > 72) recommendations.push(`Incubation hours ${hours}h — optimal is 24–72 hours.`);

    setResult({ score, level, color, bg, advice, recommendations, productivity });
  };

  const fields = [
    { label: "pH *", key: "ph", placeholder: "e.g. 6.8", hint: "Optimal: 6.5–7.2", type: "number" },
    { label: "Temperature °C *", key: "temp", placeholder: "e.g. 37", hint: "Optimal: 35–38°C", type: "number" },
    { label: "Inoculum % *", key: "inoculum", placeholder: "e.g. 5", hint: "Optimal: 3–7%", type: "number" },
    { label: "Incubation Hours *", key: "hours", placeholder: "e.g. 48", hint: "Optimal: 24–72 hrs", type: "number" },
    { label: "Agitation RPM", key: "rpm", placeholder: "e.g. 200", hint: "Optimal: 150–250", type: "number" },
    { label: "Dissolved Oxygen %", key: "do2", placeholder: "e.g. 85", hint: "Optimal: 70–90%", type: "number" },
    { label: "Carbon Source", key: "carbonSource", placeholder: "e.g. Glucose", hint: "Primary carbon source", type: "text" },
    { label: "Carbon Conc. (g/L)", key: "carbonConc", placeholder: "e.g. 20", hint: "Concentration in g/L", type: "number" },
    { label: "Nitrogen Source", key: "nitrogenSource", placeholder: "e.g. Ammonium sulfate", hint: "Primary nitrogen source", type: "text" },
    { label: "Volume (Litres)", key: "volume", placeholder: "e.g. 100", hint: "Batch volume in litres", type: "number" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>🤖 AI Yield Prediction</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Enter fermentation parameters to predict batch yield before starting</div>
      </div>
      <div style={{ padding: "28px 40px", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ background: "white", borderRadius: 16, padding: "28px 32px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)", marginBottom: 24 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 6 }}>Enter Batch Parameters</div>
          <div style={{ fontSize: 12, color: "#888", marginBottom: 20 }}>* Required fields</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {fields.map(f => (
              <div key={f.key}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#555", textTransform: "uppercase", letterSpacing: 0.5 }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                  onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{ width: "100%", marginTop: 6, padding: "11px 14px", border: "1.5px solid #E0E0E0", borderRadius: 8, fontSize: 14, outline: "none", boxSizing: "border-box" }}
                  onFocus={e => e.target.style.borderColor = "#3949AB"}
                  onBlur={e => e.target.style.borderColor = "#E0E0E0"} />
                <div style={{ fontSize: 11, color: "#888", marginTop: 3 }}>{f.hint}</div>
              </div>
            ))}
          </div>
          <button onClick={handlePredict}
            style={{ marginTop: 28, background: "linear-gradient(135deg, #1a237e, #3949AB)", color: "white", border: "none", borderRadius: 10, padding: "13px 40px", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "block", width: "100%" }}>
            🔍 Predict Yield
          </button>
        </div>

        {result && (
          <div>
            <div style={{ background: result.bg, border: `2px solid ${result.color}`, borderRadius: 16, padding: "28px 32px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
              <div>
                <div style={{ fontSize: 13, color: result.color, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>Prediction Result</div>
                <div style={{ fontSize: 52, fontWeight: 800, color: result.color, lineHeight: 1.1 }}>{result.score}%</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: result.color, marginTop: 4 }}>Expected Yield — {result.level}</div>
                {result.productivity !== "N/A" && (
                  <div style={{ fontSize: 13, color: result.color, marginTop: 6 }}>Productivity Rate: {result.productivity} g/L/hr</div>
                )}
              </div>
              <div style={{ fontSize: 64 }}>{result.score >= 85 ? "🏆" : result.score >= 70 ? "✅" : result.score >= 55 ? "⚠️" : "❌"}</div>
            </div>

            <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 10 }}>💡 AI Recommendation</div>
              <div style={{ fontSize: 14, color: "#444", lineHeight: 1.7 }}>{result.advice}</div>
            </div>

            {result.recommendations.length > 0 && (
              <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#C62828", marginBottom: 12 }}>⚠️ Parameter Issues Found</div>
                {result.recommendations.map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, padding: "10px 14px", background: "#FFEBEE", borderRadius: 8, fontSize: 13, color: "#C62828", borderLeft: "3px solid #E53935" }}>
                    <span>•</span><span>{r}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}