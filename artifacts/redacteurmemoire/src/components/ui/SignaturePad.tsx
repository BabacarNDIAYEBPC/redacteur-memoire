import { useRef, useEffect, useState, useCallback } from "react";
import { Trash2, Check } from "lucide-react";

interface SignaturePadProps {
  onSigned: (dataUrl: string | null) => void;
  label?: string;
  width?: number;
  height?: number;
}

export function SignaturePad({
  onSigned,
  label = "Signez ici",
  width = 400,
  height = 130,
}: SignaturePadProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [isEmpty, setIsEmpty] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#0f2862";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  function getPos(
    e: React.MouseEvent | React.TouchEvent,
    canvas: HTMLCanvasElement
  ) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      };
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  const startDraw = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      e.preventDefault();
      isDrawing.current = true;
      setConfirmed(false);
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const { x, y } = getPos(e, canvas);
      ctx.beginPath();
      ctx.moveTo(x, y);
    },
    []
  );

  const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPos(e, canvas);
    ctx.lineTo(x, y);
    ctx.stroke();
    setIsEmpty(false);
  }, []);

  const endDraw = useCallback(() => {
    isDrawing.current = false;
  }, []);

  function clearPad() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setIsEmpty(true);
    setConfirmed(false);
    onSigned(null);
  }

  function confirmSignature() {
    const canvas = canvasRef.current;
    if (!canvas || isEmpty) return;
    const dataUrl = canvas.toDataURL("image/png");
    setConfirmed(true);
    onSigned(dataUrl);
  }

  return (
    <div className="space-y-2">
      <div className="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-white"
        style={{ touchAction: "none" }}>
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          className="w-full cursor-crosshair block"
          style={{ height: `${height}px` }}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
        />
        {isEmpty && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <p className="text-gray-300 text-sm font-medium select-none">✍️ {label}</p>
          </div>
        )}
        {confirmed && (
          <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
            <Check size={12} />
          </div>
        )}
        <div className="absolute bottom-0 left-4 right-4 border-b border-gray-200 border-dashed" style={{ bottom: 20 }} />
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={clearPad}
          disabled={isEmpty}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs border border-gray-200 rounded-lg text-gray-500 hover:text-red-500 hover:border-red-300 transition-all disabled:opacity-40"
        >
          <Trash2 size={12} /> Effacer
        </button>
        <button
          type="button"
          onClick={confirmSignature}
          disabled={isEmpty || confirmed}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-semibold transition-all disabled:opacity-40 ${
            confirmed
              ? "bg-green-100 text-green-700 border border-green-300"
              : "bg-[#0f2862] text-white hover:bg-[#1a3d8a]"
          }`}
        >
          <Check size={12} /> {confirmed ? "Signature confirmée ✓" : "Valider la signature"}
        </button>
      </div>
    </div>
  );
}
