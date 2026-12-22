"use client";
import { useState, useRef, useEffect } from "react";
import { Trash2, Plus, Ruler, RotateCcw, Download } from "lucide-react";
import { toast } from "sonner";
import { uid } from "@/lib/utils";

interface Room {
  id: string;
  x: number; y: number; w: number; h: number;
  label: string;
}

export function Canvas2D() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState<{ id: string; dx: number; dy: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  // Faqat client tomonda boshlang'ich xona yaratamiz
  useEffect(() => {
    setRooms([{ id: uid(), x: 60, y: 60, w: 200, h: 140, label: "Xona 1" }]);
    setHydrated(true);
  }, []);

  const addRoom = () => {
    const idx = rooms.length + 1;
    setRooms([...rooms, {
      id: uid(), x: 80 + idx * 30, y: 80 + idx * 30,
      w: 180, h: 120, label: `Xona ${idx}`,
    }]);
  };

  const removeRoom = (id: string) => {
    setRooms(rooms.filter(r => r.id !== id));
    if (selected === id) setSelected(null);
    toast.success("O'chirildi");
  };

  const updateRoom = (id: string, field: keyof Room, value: number | string) => {
    setRooms(rooms.map(r => r.id === id ? { ...r, [field]: value } : r));
  };

  const onMouseDown = (e: React.MouseEvent, room: Room) => {
    e.stopPropagation();
    setSelected(room.id);
    const pt = getPoint(e);
    setDragging({ id: room.id, dx: pt.x - room.x, dy: pt.y - room.y });
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const pt = getPoint(e);
    setRooms(rooms.map(r => r.id === dragging.id
      ? { ...r, x: Math.max(0, pt.x - dragging.dx), y: Math.max(0, pt.y - dragging.dy) }
      : r));
  };

  const onMouseUp = () => setDragging(null);

  const getPoint = (e: React.MouseEvent) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / zoom,
      y: (e.clientY - rect.top) / zoom,
    };
  };

  const totalArea = rooms.reduce((s, r) => s + (r.w / 100) * (r.h / 100), 0);
  const totalPerimeter = rooms.reduce((s, r) => s + 2 * ((r.w / 100) + (r.h / 100)), 0);

  const exportSVG = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const data = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([data], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `drawing-${uid()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("SVG yuklab olindi");
  };

  const reset = () => {
    setRooms([{ id: uid(), x: 60, y: 60, w: 200, h: 140, label: "Xona 1" }]);
    setSelected(null);
    toast.success("Tozalandi");
  };

  if (!hydrated) {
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

  return (
    <div className="drawing-wrap">
      <div className="drawing-toolbar">
        <button onClick={addRoom} className="btn btn-solid btn-sm">
          <Plus style={{ width: 14, height: 14 }} /> Xona qo'shish
        </button>
        <button onClick={reset} className="btn btn-ghost btn-sm">
          <RotateCcw style={{ width: 14, height: 14 }} /> Tozalash
        </button>
        <button onClick={exportSVG} className="btn btn-ghost btn-sm">
          <Download style={{ width: 14, height: 14 }} /> SVG
        </button>
        <div style={{ flex: 1 }} />
        <div className="flex items-center gap-2">
          <Ruler style={{ width: 14, height: 14, color: "var(--concrete-grey)" }} />
          <span className="text-xs mono muted">100 px = 1 m</span>
        </div>
      </div>

      <div className="drawing-content">
        <svg ref={svgRef}
          className="drawing-svg"
          width={800 * zoom} height={500 * zoom}
          viewBox="0 0 800 500"
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onClick={() => setSelected(null)}>

          <defs>
            <pattern id="grid-small" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#45B9D1" strokeWidth="0.3" opacity="0.3" />
            </pattern>
            <pattern id="grid-large" width="100" height="100" patternUnits="userSpaceOnUse">
              <rect width="100" height="100" fill="url(#grid-small)" />
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="#45B9D1" strokeWidth="0.6" opacity="0.5" />
            </pattern>
          </defs>

          <rect width="800" height="500" fill="#0f1e30" />
          <rect width="800" height="500" fill="url(#grid-large)" />

          {rooms.map(r => (
            <g key={r.id}
              onMouseDown={(e) => onMouseDown(e, r)}
              style={{ cursor: dragging?.id === r.id ? "grabbing" : "grab" }}>

              <rect x={r.x} y={r.y} width={r.w} height={r.h}
                fill={selected === r.id ? "rgba(69,185,209,0.15)" : "rgba(244,246,248,0.08)"}
                stroke={selected === r.id ? "#45B9D1" : "#F4F6F8"}
                strokeWidth={selected === r.id ? 2 : 1.5} />

              {selected === r.id && (
                <>
                  <circle cx={r.x} cy={r.y} r="4" fill="#F1BD4B" />
                  <circle cx={r.x + r.w} cy={r.y} r="4" fill="#F1BD4B" />
                  <circle cx={r.x} cy={r.y + r.h} r="4" fill="#F1BD4B" />
                  <circle cx={r.x + r.w} cy={r.y + r.h} r="4" fill="#F1BD4B" />
                </>
              )}

              <text x={r.x + 8} y={r.y + 18}
                fill="#F4F6F8" fontSize="11"
                fontFamily="IBM Plex Mono, monospace">
                {r.label}
              </text>

              <text x={r.x + r.w / 2} y={r.y + r.h / 2}
                textAnchor="middle" fill="#45B9D1" fontSize="10"
                fontFamily="IBM Plex Mono, monospace">
                {(r.w / 100).toFixed(2)} × {(r.h / 100).toFixed(2)} m
              </text>
              <text x={r.x + r.w / 2} y={r.y + r.h / 2 + 14}
                textAnchor="middle" fill="#F1BD4B" fontSize="9"
                fontFamily="IBM Plex Mono, monospace">
                {((r.w / 100) * (r.h / 100)).toFixed(2)} m²
              </text>

              <line x1={r.x} y1={r.y - 15} x2={r.x + r.w} y2={r.y - 15}
                stroke="#F1BD4B" strokeWidth="0.7" />
              <line x1={r.x} y1={r.y - 18} x2={r.x} y2={r.y - 12}
                stroke="#F1BD4B" strokeWidth="0.7" />
              <line x1={r.x + r.w} y1={r.y - 18} x2={r.x + r.w} y2={r.y - 12}
                stroke="#F1BD4B" strokeWidth="0.7" />
              <text x={r.x + r.w / 2} y={r.y - 20}
                textAnchor="middle" fill="#F1BD4B" fontSize="9"
                fontFamily="IBM Plex Mono, monospace">
                {(r.w / 100).toFixed(2)} m
              </text>
            </g>
          ))}

          <g transform="translate(20, 470)">
            <rect x="0" y="0" width="100" height="6" fill="#F4F6F8" />
            <rect x="0" y="0" width="25" height="6" fill="#45B9D1" />
            <rect x="50" y="0" width="25" height="6" fill="#45B9D1" />
            <text x="0" y="20" fill="#F4F6F8" fontSize="9" fontFamily="IBM Plex Mono, monospace">0</text>
            <text x="94" y="20" fill="#F4F6F8" fontSize="9" fontFamily="IBM Plex Mono, monospace">1 m</text>
          </g>
        </svg>

        <div className="drawing-inspector">
          <h3 className="card-title">Ob'ektlar</h3>
          {rooms.map(r => (
            <div key={r.id} className={`inspector-item ${selected === r.id ? "active" : ""}`}
              onClick={() => setSelected(r.id)}>
              <div className="flex items-center justify-between mb-2">
                <input value={r.label}
                  onChange={e => updateRoom(r.id, "label", e.target.value)}
                  className="inspector-input"
                  onClick={e => e.stopPropagation()} />
                <button onClick={(e) => { e.stopPropagation(); removeRoom(r.id); }}
                  className="icon-btn danger">
                  <Trash2 style={{ width: 12, height: 12, color: "var(--error-red)" }} />
                </button>
              </div>
              <div className="inspector-row">
                <label>X: <input type="number" value={Math.round(r.x)} onChange={e => updateRoom(r.id, "x", Number(e.target.value))} onClick={e => e.stopPropagation()} /></label>
                <label>Y: <input type="number" value={Math.round(r.y)} onChange={e => updateRoom(r.id, "y", Number(e.target.value))} onClick={e => e.stopPropagation()} /></label>
              </div>
              <div className="inspector-row">
                <label>W: <input type="number" value={Math.round(r.w)} onChange={e => updateRoom(r.id, "w", Number(e.target.value))} onClick={e => e.stopPropagation()} /></label>
                <label>H: <input type="number" value={Math.round(r.h)} onChange={e => updateRoom(r.id, "h", Number(e.target.value))} onClick={e => e.stopPropagation()} /></label>
              </div>
            </div>
          ))}

          <div className="drawing-summary">
            <h3 className="card-title">Xulosa</h3>
            <div className="summary-row">
              <span className="muted text-xs">Jami maydon</span>
              <span className="mono strong">{totalArea.toFixed(2)} m²</span>
            </div>
            <div className="summary-row">
              <span className="muted text-xs">Perimetr</span>
              <span className="mono strong">{totalPerimeter.toFixed(2)} m</span>
            </div>
            <div className="summary-row">
              <span className="muted text-xs">Xonalar</span>
              <span className="mono strong">{rooms.length} ta</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
