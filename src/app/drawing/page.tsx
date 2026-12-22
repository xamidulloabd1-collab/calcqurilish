"use client";
import { Suspense } from "react";
import { PenTool } from "lucide-react";
import { Canvas2D } from "@/components/drawing/Canvas2D";

function DrawingFallback() {
  return (
    <div className="drawing-wrap">
      <div className="drawing-toolbar">
        <span className="text-xs mono muted">Yuklanmoqda...</span>
      </div>
      <div style={{ padding: 40, textAlign: "center", color: "var(--concrete-grey)" }}>
        Chizma maydoni tayyorlanmoqda...
      </div>
    </div>
  );
}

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
      <Suspense fallback={<DrawingFallback />}>
        <Canvas2D />
      </Suspense>
    </div>
  );
}
