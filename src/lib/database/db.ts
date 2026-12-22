import Dexie, { Table } from "dexie";
import { Project, Material, CalculationResult, Estimate, BOQItem } from "@/types";

export class QDB extends Dexie {
  projects!: Table<Project, string>;
  materials!: Table<Material, string>;
  calculations!: Table<CalculationResult, string>;
  estimates!: Table<Estimate, string>;
  boq!: Table<BOQItem, string>;

  constructor() {
    super("qurilishcalc");
    this.version(1).stores({
      projects: "id, name, status, type, createdAt",
      materials: "id, name, category, sku",
      calculations: "id, projectId, module, createdAt",
      estimates: "id, projectId, status, createdAt",
      boq: "id, category",
    });
  }
}

export const db = new QDB();
