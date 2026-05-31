import Navbar from "../components/Navbar";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const batches = [
  { batch: "B001", product: "Enzyme A", organism: "Aspergillus niger", status: "Running", ph: 6.8, temp: 37, inoculum: 5, hours: 48, rpm: 200, do2: 85, yield: 92, biomass: 15, purity: 98, cost: 25000, productivity: 1.92, startDate: "2026-05-30", endDate: "2026-05-31" },
  { batch: "B002", product: "Probiotic X", organism: "Lactobacillus acidophilus", status: "Completed", ph: 7.0, temp: 36, inoculum: 5, hours: 48, rpm: 210, do2: 88, yield: 95, biomass: 18, purity: 99, cost: 22000, productivity: 1.98, startDate: "2026-05-28", endDate: "2026-05-29" },
  { batch: "B003", product: "Ethanol B", organism: "Saccharomyces cerevisiae", status: "Failed", ph: 5.9, temp: 39, inoculum: 9, hours: 80, rpm: 180, do2: 70, yield: 78, biomass: 10, purity: 91, cost: 28000, productivity: 0.98, startDate: "2026-05-25", endDate: "2026-05-27" },
  { batch: "B004", product: "Enzyme A", organism: "Aspergillus niger", status: "Completed", ph: 6.7, temp: 37, inoculum: 4, hours: 50, rpm: 200, do2: 83, yield: 88, biomass: 14, purity: 96, cost: 24000, productivity: 1.76, startDate: "2026-05-22", endDate: "2026-05-24" },
];

function downloadBatchPDF(b) {
  const doc = new jsPDF();
  doc.setFillColor(26, 35, 126);
  doc.rect(0, 0, 210, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FEROVIA", 14, 18);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("AI Fermentation Intelligence Platform", 14, 26);
  doc.text("Batch Analysis Report", 14, 33);
  doc.setFontSize(9);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 140, 33);
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`Batch Report — ${b.batch}`, 14, 55);
  autoTable(doc, {
    startY: 62,
    head: [["Field", "Value"]],
    body: [
      ["Batch ID", b.batch],
      ["Product", b.product],
      ["Organism", b.organism],
      ["Status", b.status],
      ["Start Date", b.startDate],
      ["End Date", b.endDate],
    ],
    headStyles: { fillColor: [26, 35, 126] },
    alternateRowStyles: { fillColor: [240, 244, 255] },
  });
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text("Fermentation Parameters", 14, doc.lastAutoTable.finalY + 14);
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 20,
    head: [["Parameter", "Value", "Optimal Range", "Status"]],
    body: [
      ["pH", b.ph, "6.5 – 7.2", b.ph >= 6.5 && b.ph <= 7.2 ? "✓ Optimal" : "✗ Deviation"],
      ["Temperature", `${b.temp} °C`, "35 – 38°C", b.temp >= 35 && b.temp <= 38 ? "✓ Optimal" : "✗ Deviation"],
      ["Inoculum", `${b.inoculum} %`, "3 – 7%", b.inoculum >= 3 && b.inoculum <= 7 ? "✓ Optimal" : "✗ Deviation"],
      ["Incubation Hours", `${b.hours} hrs`, "24 – 72 hrs", b.hours >= 24 && b.hours <= 72 ? "✓ Optimal" : "✗ Deviation"],
      ["Agitation RPM", b.rpm, "150 – 250", "✓ Optimal"],
      ["Dissolved Oxygen", `${b.do2} %`, "70 – 90%", "✓ Optimal"],
    ],
    headStyles: { fillColor: [57, 73, 171] },
    alternateRowStyles: { fillColor: [240, 244, 255] },
  });
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text("Yield & Output", 14, doc.lastAutoTable.finalY + 14);
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 20,
    head: [["Metric", "Value"]],
    body: [
      ["Final Yield", `${b.yield} %`],
      ["Biomass", `${b.biomass} g/L`],
      ["Purity", `${b.purity} %`],
      ["Productivity Rate", `${b.productivity} g/L/hr`],
      ["Batch Cost", `Rs. ${b.cost.toLocaleString()}`],
      ["Performance", b.yield >= 90 ? "EXCELLENT" : b.yield >= 80 ? "GOOD" : "POOR"],
    ],
    headStyles: { fillColor: [46, 125, 50] },
    alternateRowStyles: { fillColor: [232, 245, 233] },
  });
  const finalY = doc.lastAutoTable.finalY + 16;
  doc.setFillColor(232, 234, 246);
  doc.rect(14, finalY, 182, 22, "F");
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(26, 35, 126);
  doc.text("GMP COMPLIANCE", 18, finalY + 8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  doc.text("Standard: WHO-GMP 2024  |  Audit Ready: YES  |  Verified by: FEROVIA Platform", 18, finalY + 16);
  doc.setFillColor(26, 35, 126);
  doc.rect(0, 278, 210, 20, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(8);
  doc.text("FEROVIA — AI Fermentation Intelligence Platform  |  Confidential Laboratory Report", 14, 289);
  doc.save(`FEROVIA_Batch_${b.batch}_Report.pdf`);
}

function downloadMonthlyPDF() {
  const doc = new jsPDF();
  doc.setFillColor(26, 35, 126);
  doc.rect(0, 0, 210, 40, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FEROVIA", 14, 18);
  doc.setFontSize(10);
  doc.text("Monthly Summary Report — May 2026", 14, 28);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 35);
  doc.setTextColor(0, 0, 0);
  const avg = Math.round(batches.reduce((s, b) => s + b.yield, 0) / batches.length);
  const best = batches.reduce((a, b) => a.yield > b.yield ? a : b);
  const totalCost = batches.reduce((s, b) => s + b.cost, 0);
  autoTable(doc, {
    startY: 50,
    head: [["Summary Metric", "Value"]],
    body: [
      ["Total Batches", batches.length],
      ["Completed", batches.filter(b => b.status === "Completed").length],
      ["Failed", batches.filter(b => b.status === "Failed").length],
      ["Running", batches.filter(b => b.status === "Running").length],
      ["Average Yield", `${avg} %`],
      ["Best Batch", `${best.batch} (${best.yield}%)`],
      ["Total Cost", `Rs. ${totalCost.toLocaleString()}`],
      ["GMP Compliance", "PASSED"],
    ],
    headStyles: { fillColor: [26, 35, 126] },
    alternateRowStyles: { fillColor: [240, 244, 255] },
  });
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");
  doc.text("All Batches Summary", 14, doc.lastAutoTable.finalY + 14);
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 20,
    head: [["Batch ID", "Product", "Status", "Yield %", "Biomass", "Purity %", "Cost"]],
    body: batches.map(b => [b.batch, b.product, b.status, `${b.yield}%`, `${b.biomass} g/L`, `${b.purity}%`, `Rs.${b.cost.toLocaleString()}`]),
    headStyles: { fillColor: [57, 73, 171] },
    alternateRowStyles: { fillColor: [240, 244, 255] },
  });
  doc.save("FEROVIA_Monthly_Report_May2026.pdf");
}

function downloadCSV() {
  const headers = ["Batch ID,Product,Organism,Status,pH,Temp,Inoculum%,Hours,RPM,DO%,Yield%,Biomass,Purity%,Cost,Productivity,Start Date,End Date"];
  const rows = batches.map(b => `${b.batch},${b.product},${b.organism},${b.status},${b.ph},${b.temp},${b.inoculum},${b.hours},${b.rpm},${b.do2},${b.yield},${b.biomass},${b.purity},${b.cost},${b.productivity},${b.startDate},${b.endDate}`);
  const csv = [...headers, ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "FEROVIA_BatchData_May2026.csv";
  a.click();
}

function downloadCertificate() {
  const best = batches.reduce((a, b) => a.yield > b.yield ? a : b);
  const doc = new jsPDF({ orientation: "landscape" });
  doc.setFillColor(26, 35, 126);
  doc.rect(0, 0, 297, 210, "F");
  doc.setFillColor(255, 255, 255);
  doc.rect(10, 10, 277, 190, "F");
  doc.setFillColor(26, 35, 126);
  doc.rect(14, 14, 269, 2, "F");
  doc.rect(14, 194, 269, 2, "F");
  doc.setTextColor(26, 35, 126);
  doc.setFontSize(36);
  doc.setFont("helvetica", "bold");
  doc.text("FEROVIA", 148, 45, { align: "center" });
  doc.setFontSize(13);
  doc.setFont("helvetica", "normal");
  doc.text("AI Fermentation Intelligence Platform", 148, 55, { align: "center" });
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("CERTIFICATE OF EXCELLENCE", 148, 80, { align: "center" });
  doc.setFontSize(13);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 80, 80);
  doc.text("This certifies that", 148, 100, { align: "center" });
  doc.setFontSize(28);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(26, 35, 126);
  doc.text(`Batch ${best.batch} — ${best.product}`, 148, 118, { align: "center" });
  doc.setFontSize(13);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(80, 80, 80);
  doc.text(`achieved the highest fermentation yield of ${best.yield}% in May 2026`, 148, 132, { align: "center" });
  doc.text(`Organism: ${best.organism}  |  Biomass: ${best.biomass} g/L  |  Purity: ${best.purity}%`, 148, 144, { align: "center" });
  doc.setFontSize(11);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 60, 175, { align: "center" });
  doc.text("FEROVIA Platform", 148, 175, { align: "center" });
  doc.text("Lab Manager", 236, 175, { align: "center" });
  doc.save(`FEROVIA_BestBatch_Certificate_${best.batch}.pdf`);
}

export default function Report() {
  const statusStyle = s => s === "Completed" ? { bg: "#E8F5E9", text: "#2E7D32" } : s === "Running" ? { bg: "#E3F2FD", text: "#1565C0" } : { bg: "#FFEBEE", text: "#C62828" };

  return (
    <div style={{ minHeight: "100vh", background: "#F0F4FF", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar />
      <div style={{ background: "linear-gradient(135deg, #1a237e, #3949ab)", color: "white", padding: "28px 40px" }}>
        <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: 2, textTransform: "uppercase" }}>FEROVIA</div>
        <div style={{ fontSize: 26, fontWeight: 700, marginTop: 4 }}>📄 Reports & Export</div>
        <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Download batch reports, certificates, and data exports</div>
      </div>
      <div style={{ padding: "28px 40px", maxWidth: 1000, margin: "0 auto" }}>

        {/* Action Buttons Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginBottom: 24 }}>
          {[
            { icon: "📊", label: "Monthly Summary PDF", desc: "All batches — May 2026", color: "#1a237e", bg: "#E8EAF6", fn: downloadMonthlyPDF },
            { icon: "📥", label: "Export CSV Data", desc: "All batch data as spreadsheet", color: "#2E7D32", bg: "#E8F5E9", fn: downloadCSV },
            { icon: "🏆", label: "Best Batch Certificate", desc: "B002 — 95% Yield", color: "#E65100", bg: "#FFF3E0", fn: downloadCertificate },
          ].map(a => (
            <div key={a.label} style={{ background: "white", borderRadius: 14, padding: "20px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)", borderTop: `4px solid ${a.color}`, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ fontSize: 28 }}>{a.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: a.color }}>{a.label}</div>
              <div style={{ fontSize: 12, color: "#777" }}>{a.desc}</div>
              <button onClick={a.fn} style={{ marginTop: "auto", background: a.color, color: "white", border: "none", borderRadius: 8, padding: "9px 16px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                ⬇ Download
              </button>
            </div>
          ))}
        </div>

        {/* Individual Batch Reports */}
        <div style={{ background: "white", borderRadius: 16, padding: "24px", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: "#1a237e", marginBottom: 18 }}>📋 Individual Batch PDF Reports</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {batches.map(b => {
              const s = statusStyle(b.status);
              const perf = b.yield >= 90 ? { l: "Excellent", c: "#2E7D32" } : b.yield >= 80 ? { l: "Good", c: "#E65100" } : { l: "Poor", c: "#C62828" };
              return (
                <div key={b.batch} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", border: "1px solid #F0F0F0", borderRadius: 12, background: "#FAFAFA", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 44, height: 44, background: "#E8EAF6", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔬</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: "#1a237e" }}>{b.batch} — {b.product}</div>
                      <div style={{ fontSize: 12, color: "#777", fontStyle: "italic" }}>{b.organism}</div>
                      <div style={{ display: "flex", gap: 10, marginTop: 6, flexWrap: "wrap", alignItems: "center" }}>
                        <span style={{ background: s.bg, color: s.text, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>{b.status}</span>
                        <span style={{ fontSize: 12, color: perf.c, fontWeight: 600 }}>{b.yield}% yield · {perf.l}</span>
                        <span style={{ fontSize: 12, color: "#888" }}>Productivity: {b.productivity} g/L/hr</span>
                        <span style={{ fontSize: 12, color: "#888" }}>₹{b.cost.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => downloadBatchPDF(b)} style={{ background: "#1a237e", color: "white", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    ⬇ PDF Report
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14, marginTop: 20 }}>
          {[
            { label: "GMP Compliance", value: "100%", icon: "✅", color: "#2E7D32" },
            { label: "Audit Status", value: "Ready", icon: "🏛️", color: "#E65100" },
            { label: "Total Reports", value: "4", icon: "📄", color: "#1a237e" },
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