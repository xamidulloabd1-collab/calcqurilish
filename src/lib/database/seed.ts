import { db } from "./db";
import { uid } from "@/lib/utils";

export async function seedIfEmpty() {
  const count = await db.projects.count();
  if (count > 0) return;

  // Namuna loyiha
  await db.projects.add({
    id: uid(),
    name: "Namuna: 2 qavatli uy",
    number: "P-0001",
    type: "residential",
    client: "Demo mijoz",
    location: "Toshkent, Chilonzor",
    startDate: new Date().toISOString().slice(0, 10),
    plannedEnd: new Date(Date.now() + 180 * 86400000).toISOString().slice(0, 10),
    area: 240,
    floors: 2,
    buildingType: "G'isht",
    description: "Demo loyiha — barcha modullarni sinab ko'rish uchun.",
    status: "active",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  });

  // Namuna materiallar
  const mats = [
    { name: "Portland sement M400", category: "Cement", unit: "kg", price: 1200 },
    { name: "Qurilish qumi", category: "Sand", unit: "m³", price: 180000 },
    { name: "Shag'al 5-20", category: "Gravel", unit: "m³", price: 250000 },
    { name: "Beton M300", category: "Concrete", unit: "m³", price: 850000 },
    { name: "G'isht keramik M100", category: "Brick", unit: "dona", price: 1100 },
    { name: "Gazoblok 600×300×200", category: "Blocks", unit: "dona", price: 8500 },
    { name: "Armatura A500 Ø12", category: "Reinforcement", unit: "kg", price: 9500 },
    { name: "Tom profnastil C21", category: "Roofing", unit: "m²", price: 75000 },
    { name: "Kafel 600×600", category: "Tiles", unit: "m²", price: 120000 },
    { name: "Bo'yoq lateks 10L", category: "Paint", unit: "paket", price: 350000 },
    { name: "Suvoq gipsli 30kg", category: "Plaster", unit: "qop", price: 65000 },
    { name: "Kabel VVG 3×2.5", category: "Electrical", unit: "m", price: 18000 },
    { name: "Polipropilen quvur Ø25", category: "Plumbing", unit: "m", price: 12000 },
    { name: "Minvata 100mm", category: "Insulation", unit: "m²", price: 45000 },
  ];

  for (const m of mats) {
    await db.materials.add({
      id: uid(),
      name: m.name,
      category: m.category,
      sku: `SKU-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      brand: "",
      description: "",
      unit: m.unit,
      purchasePrice: m.price,
      sellingPrice: m.price,
      supplier: "",
      stock: 0,
      minStock: 0,
      notes: "Demo ma'lumot — o'zgartiring",
      priceHistory: [],
    });
  }

  // Namuna BOQ qatorlari
  const boqItems = [
    { category: "Poydevor", description: "Beton M300 (strip foundation)", quantity: 12, unit: "m³", unitPrice: 850000 },
    { category: "Poydevor", description: "Armatura A500 Ø12", quantity: 800, unit: "kg", unitPrice: 9500 },
    { category: "Devor", description: "G'isht keramik M100", quantity: 15000, unit: "dona", unitPrice: 1100 },
    { category: "Devor", description: "Suvoq gipsli", quantity: 200, unit: "m²", unitPrice: 35000 },
    { category: "Tom", description: "Profnastil C21", quantity: 180, unit: "m²", unitPrice: 75000 },
    { category: "Pol", description: "Kafel 600×600", quantity: 120, unit: "m²", unitPrice: 120000 },
    { category: "Bo'yoq", description: "Lateks bo'yoq 10L", quantity: 15, unit: "paket", unitPrice: 350000 },
  ];

  for (let i = 0; i < boqItems.length; i++) {
    const it = boqItems[i];
    await db.boq.add({
      id: uid(),
      order: i + 1,
      category: it.category,
      description: it.description,
      quantity: it.quantity,
      unit: it.unit,
      unitPrice: it.unitPrice,
      total: it.quantity * it.unitPrice,
      notes: "Demo",
    });
  }
}
