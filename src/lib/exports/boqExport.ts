import * as XLSX from "exceljs";
import Papa from "papaparse";
import { BOQItem } from "@/types";
import { saveAs } from "file-saver";

export async function exportBOQXLSX(items: BOQItem[], filename = "boq.xlsx") {
  const wb = new XLSX.Workbook();
  const ws = wb.addWorksheet("BOQ");

  ws.columns = [
    { header: "#", key: "order", width: 6 },
    { header: "Kategoriya", key: "category", width: 20 },
    { header: "Tavsif", key: "description", width: 40 },
    { header: "Miqdor", key: "quantity", width: 12 },
    { header: "Birlik", key: "unit", width: 10 },
    { header: "Narx", key: "unitPrice", width: 18 },
    { header: "Jami", key: "total", width: 18 },
    { header: "Izoh", key: "notes", width: 30 },
  ];

  ws.getRow(1).font = { bold: true, color: { argb: "FFF4F6F8" } };
  ws.getRow(1).fill = {
    type: "pattern", pattern: "solid",
    fgColor: { argb: "FF14263D" },
  };

  items.forEach((it, i) => ws.addRow({ ...it, order: i + 1 }));

  const total = items.reduce((s, i) => s + i.total, 0);
  const totalRow = ws.addRow({ order: "", category: "", description: "UMUMIY SUMMA", quantity: "", unit: "", unitPrice: "", total, notes: "" });
  totalRow.font = { bold: true };

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export function exportBOQCSV(items: BOQItem[], filename = "boq.csv") {
  const data = items.map((it, i) => ({
    "#": i + 1,
    Kategoriya: it.category,
    Tavsif: it.description,
    Miqdor: it.quantity,
    Birlik: it.unit,
    Narx: it.unitPrice,
    Jami: it.total,
    Izoh: it.notes,
  }));
  const csv = Papa.unparse(data);
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}
