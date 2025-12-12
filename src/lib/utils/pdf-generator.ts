import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export function generatePDF(
  columns: { header: string; dataKey: string }[],
  data: any[],
  filename = "table.pdf"
) {
  const doc = new jsPDF();
  autoTable(doc, {
    head: [columns.map((c) => c.header)],
    body: data.map((d) => columns.map((c) => d[c.dataKey])),
  });
  doc.save(filename);
}