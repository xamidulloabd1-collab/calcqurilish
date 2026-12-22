"use client";
import { PenTool } from "lucide-react";
import { Canvas2D } from "@/components/drawing/Canvas2D";

export default function DrawingPage() {
  return (
    <div className="page">
      <div className="page-title">
        <PenTool />
        <h1>2D Chizma studiyasi</h1>
      </div>
      <p className="muted mb-6" style={{ maxWidth: 720 }}>
        Xonalar o'lchamlarini vizual chizib, maydon va perimetrni avtomatik hisoblang.
        100 px = 1 m shkalasi. Bu professional CAD emas — faqat hisob-kitob uchun vizualizatsiya.
      </p>
      <Canvas2D />
    </div>
  );
}
