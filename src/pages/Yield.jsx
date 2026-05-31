import Navbar from "../components/Navbar";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, Legend } from "recharts";

const batches = [
  { batch: "B001", yield: 92, ph: 6.8, temp: 37, inoculum: 5, hours: 48, cost: 25000, biomass: 15, purity: 98 },
  { batch: "B002", yield: 95, ph: 7.0, temp: 36, inoculum: 5, hours: 48, cost: 22000, biomass: 18, purity: 99 },
  { batch: "B003", yield: 78, ph: 5.9, temp: 39, inoculum: 9, hours: 80, cost: 28000, biomass: 10, purity: 91 },
  { batch: "B004", yield: 88, ph: 6.7, temp: 37, inoculum: 4, hours: 50, cost: 24000, biomass: 14, purity: 96 },
];

const best = batches.reduce((a, b) => (a.yield > b.yield ? a : b));
const avg = Math.round(batches.reduce((s, b) => s + b.yield, 0) / batches.length);
const recommended = {
  ph: (batches.slice(0,2).reduce((s,b)=>s+b.ph,0)/2).toFixed(1),
  temp: (batches.slice(0,2).reduce((s,b)=>s+b.temp,0)/2).toFixed(1),
  inoculum: (batches.slice(0,2).reduce((s,b)=>s+b.inoculum,0)/2).toFixed(1),
  hours: (batches.slice(0,2).reduce((s,b)=>s+b.hours,0)/2).toFixed(0),
};

export default function Yield() {
  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>📈 Yield Analytics</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Batch performance comparison and optimization insights</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1100, margin: "0 auto" }}>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
          <div style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: "4px solid #2E7D32" }}>
            <div style={{ fontSize: 13, color: "#666" }}>Best Yield</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#2E7D32" }}>{best.yield}%</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Batch {best.batch}</div>
          </div>
          <div style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: "4px solid #1a237e" }}>
            <div style={{ fontSize: 13, color: "#666" }}>Average Yield</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#1a237e" }}>{avg}%</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Across {batches.length} batches</div>
          </div>
          <div style={{ background: "white", borderRadius: 12, padding: "18px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", borderTop: "4px solid #E65100" }}>
            <div style={{ fontSize: 13, color: "#666" }}>Lowest Yield</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: "#E65100" }}>{Math.min(...batches.map(b=>b.yield))}%</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Needs improvement</div>
          </div>
        </div>

        {/* Bar Chart */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 16 }}>📊 Batch Yield Comparison</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={batches}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="batch" tick={{ fontSize: 12 }} />
              <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
              <Tooltip formatter={v => [v + "%", "Yield"]} />
              <Bar dataKey="yield" radius={[6,6,0,0]}
                fill="#3949AB"
                label={{ position: "top", fontSize: 12, fontWeight: 600, formatter: v => v+"%" }} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Yield Table */}
        <div style={{ background: "white", borderRadius: 14, padding: "20px 24px", marginBottom: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "#1a237e", marginBottom: 14 }}>🔬 Detailed Yield Data</div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#E8EAF6" }}>
                {["Batch", "Yield %", "Biomass (g/L)", "Purity %", "Batch Cost", "Performance"].map(h => (
                  <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#3949AB" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {batches.map((b, i) => {
                const perf = b.yield >= 90 ? { l: "Excellent", c: "#2E7D32", bg: "#E8F5E9" } : b.yield >= 80 ? { l: "Good", c: "#E65100", bg: "#FFF3E0" } : { l: "Poor", c: "#C62828", bg: "#FFEBEE" };
                return (
                  <tr key={b.batch} style={{ borderBottom: "1px solid #F5F5F5", background: i % 2 === 0 ? "white" : "#FAFAFA" }}>
                    <td style={{ padding: "12px 14px", fontSize: 13, fontWeight: 700, color: "#1a237e" }}>{b.batch}{b.batch === best.batch && <span style={{ marginLeft: 6, fontSize: 10, background: "#E8F5E9", color: "#2E7D32", padding: "2px 7px", borderRadius: 10, fontWeight: 600 }}>BEST</span>}</td>
                    <td style={{ padding: "12px 14px", fontSize: 14, fontWeight: 700, color: perf.c }}>{b.yield}%</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{b.biomass} g/L</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>{b.purity}%</td>
                    <td style={{ padding: "12px 14px", fontSize: 13, color: "#555" }}>₹{b.cost.toLocaleString()}</td>
                    <td style={{ padding: "12px 14px" }}><span style={{ background: perf.bg, color: perf.c, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>{perf.l}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Next Batch Recommendation — KILLER FEATURE */}
        <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)", color: "white", borderRadius: 16, padding: "24px 28px" }}>
          <div style={{ fontSize: 13, opacity: 0.8, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>🧠 AI Next Batch Recommendation</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Optimal Parameters for Your Next Batch</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
            {[
              { label: "pH", value: recommended.ph },
              { label: "Temperature", value: recommended.temp + "°C" },
              { label: "Inoculum", value: recommended.inoculum + "%" },
              { label: "Incubation", value: recommended.hours + " hrs" },
            ].map(r => (
              <div key={r.label} style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 11, opacity: 0.8, marginBottom: 4 }}>{r.label}</div>
                <div style={{ fontSize: 22, fontWeight: 700 }}>{r.value}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, fontSize: 12, opacity: 0.8 }}>
            Based on average of top 2 performing batches (B001 & B002) · Expected yield: ~93%
          </div>
        </div>

      </div>
    </div>
  );
}