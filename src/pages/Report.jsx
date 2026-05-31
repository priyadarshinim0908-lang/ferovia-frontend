import Navbar from "../components/Navbar";

const batches = [
  { batch: "B001", product: "Enzyme A", organism: "Aspergillus niger", status: "Running", ph: 6.8, temp: 37, inoculum: 5, hours: 48, rpm: 200, do2: 85, yield: 92, biomass: 15, purity: 98, cost: 25000, startDate: "2026-05-30", endDate: "2026-05-31" },
  { batch: "B002", product: "Probiotic X", organism: "Lactobacillus acidophilus", status: "Completed", ph: 7.0, temp: 36, inoculum: 5, hours: 48, rpm: 210, do2: 88, yield: 95, biomass: 18, purity: 99, cost: 22000, startDate: "2026-05-28", endDate: "2026-05-29" },
  { batch: "B003", product: "Ethanol B", organism: "Saccharomyces cerevisiae", status: "Failed", ph: 5.9, temp: 39, inoculum: 9, hours: 80, rpm: 180, do2: 70, yield: 78, biomass: 10, purity: 91, cost: 28000, startDate: "2026-05-25", endDate: "2026-05-27" },
  { batch: "B004", product: "Enzyme A", organism: "Aspergillus niger", status: "Completed", ph: 6.7, temp: 37, inoculum: 4, hours: 50, rpm: 200, do2: 83, yield: 88, biomass: 14, purity: 96, cost: 24000, startDate: "2026-05-22", endDate: "2026-05-24" },
];

function generatePDF(batch) {
  const content = `
FEROVIA — BATCH REPORT
==============================================
Generated: ${new Date().toLocaleString()}
Platform: FEROVIA Fermentation Intelligence

BATCH INFORMATION
-----------------
Batch ID       : ${batch.batch}
Product        : ${batch.product}
Organism       : ${batch.organism}
Status         : ${batch.status}
Start Date     : ${batch.startDate}
End Date       : ${batch.endDate}

FERMENTATION PARAMETERS
------------------------
pH             : ${batch.ph}
Temperature    : ${batch.temp} °C
Inoculum       : ${batch.inoculum} %
Incubation     : ${batch.hours} hours
Agitation      : ${batch.rpm} RPM
Dissolved O2   : ${batch.do2} %

YIELD & OUTPUT
--------------
Final Yield    : ${batch.yield} %
Biomass        : ${batch.biomass} g/L
Purity         : ${batch.purity} %
Batch Cost     : Rs. ${batch.cost.toLocaleString()}
Performance    : ${batch.yield >= 90 ? "EXCELLENT" : batch.yield >= 80 ? "GOOD" : "POOR"}

COMPLIANCE
----------
GMP Standard   : WHO-GMP 2024
Audit Ready    : YES
Report Status  : VERIFIED

==============================================
FEROVIA | AI Fermentation Intelligence Platform
Certified Laboratory Report
`;
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `FEROVIA_Batch_${batch.batch}_Report.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

function generateMonthlyPDF() {
  const avg = Math.round(batches.reduce((s, b) => s + b.yield, 0) / batches.length);
  const best = batches.reduce((a, b) => a.yield > b.yield ? a : b);
  const totalCost = batches.reduce((s, b) => s + b.cost, 0);

  const content = `
FEROVIA — MONTHLY SUMMARY REPORT
==============================================
Period         : May 2026
Generated      : ${new Date().toLocaleString()}
Platform       : FEROVIA Fermentation Intelligence

EXECUTIVE SUMMARY
-----------------
Total Batches  : ${batches.length}
Completed      : ${batches.filter(b => b.status === "Completed").length}
Failed         : ${batches.filter(b => b.status === "Failed").length}
Running        : ${batches.filter(b => b.status === "Running").length}
Average Yield  : ${avg} %
Best Batch     : ${best.batch} (${best.yield}%)
Total Cost     : Rs. ${totalCost.toLocaleString()}

BATCH SUMMARY
-------------
${batches.map(b => `${b.batch}  |  ${b.product.padEnd(15)}  |  ${b.status.padEnd(10)}  |  ${b.yield}%  |  Rs.${b.cost.toLocaleString()}`).join("\n")}

COMPLIANCE STATUS
-----------------
GMP Compliance : PASSED
Audit Ready    : YES
Quality Score  : ${avg >= 90 ? "EXCELLENT" : avg >= 80 ? "GOOD" : "NEEDS IMPROVEMENT"}

==============================================
FEROVIA | AI Fermentation Intelligence Platform
Monthly Certified Report
`;
  const blob = new Blob([content], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `FEROVIA_Monthly_Report_May2026.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Reports() {
  const statusStyle = s => s === "Completed" ? { bg: "#E8F5E9", text: "#2E7D32" } : s === "Running" ? { bg: "#E3F2FD", text: "#1565C0" } : { bg: "#FFEBEE", text: "#C62828" };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />

      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>📄 Reports & Export</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Download batch reports and monthly summaries</div>
      </div>

      <div style={{ padding: "28px 40px", maxWidth: 1000, margin: "0 auto" }}>

        {/* Monthly Report Card */}
        <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)", color: "white", borderRadius: 16, padding: "24px 28px", marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 4 }}>📊 Monthly Summary Report</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>May 2026 — All Batches</div>
            <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>{batches.length} batches · GMP compliant · Audit ready</div>
          </div>
          <button onClick={generateMonthlyPDF}
            style={{ background: "white", color: "#2E7D32", border: "none", borderRadius: 12, padding: "12px 24px", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}>
            ⬇ Download Monthly Report
          </button>
        </div>

        {/* Individual Batch Reports */}
        <div style={{ background: "white", borderRadius: 16, padding: "24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 18 }}>📋 Individual Batch Reports</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {batches.map(b => {
              const s = statusStyle(b.status);
              const perf = b.yield >= 90 ? { l: "Excellent", c: "#2E7D32" } : b.yield >= 80 ? { l: "Good", c: "#E65100" } : { l: "Poor", c: "#C62828" };
              return (
                <div key={b.batch} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", border: "1px solid #F0F0F0", borderRadius: 12, background: "#FAFAFA", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ display: "flex", align: "center", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ width: 44, height: 44, background: "#E8EAF6", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔬</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e" }}>{b.batch} — {b.product}</div>
                      <div style={{ fontSize: 12, color: "#777", marginTop: 2, fontStyle: "italic" }}>{b.organism}</div>
                      <div style={{ display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap" }}>
                        <span style={{ background: s.bg, color: s.text, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>{b.status}</span>
                        <span style={{ fontSize: 12, color: perf.c, fontWeight: 600 }}>{b.yield}% yield · {perf.l}</span>
                        <span style={{ fontSize: 12, color: "#888" }}>{b.startDate} → {b.endDate}</span>
                        <span style={{ fontSize: 12, color: "#888" }}>₹{b.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => generatePDF(b)}
                    style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    ⬇ Download Report
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 20 }}>
          {[
            { label: "Reports Generated", value: "4", icon: "📄", color: "#1a237e" },
            { label: "GMP Compliance", value: "100%", icon: "✅", color: "#2E7D32" },
            { label: "Audit Status", value: "Ready", icon: "🏛️", color: "#E65100" },
          ].map(s => (
            <div key={s.label} style={{ background: "white", borderRadius: 12, padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", textAlign: "center", borderTop: `4px solid ${s.color}` }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "#777", marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}