import { useRef, useEffect, useState } from "react";
import { RefreshCw, CheckCircle } from "lucide-react";

interface StampGeneratorProps {
  onGenerated: (dataUrl: string) => void;
}

const STAMP_COLORS = [
  { label: "Bleu marine", outer: "#0277BD", inner: "#29D5F8", text: "#0277BD" },
  { label: "Rouge officiel", outer: "#b91c1c", inner: "#dc2626", text: "#b91c1c" },
  { label: "Violet", outer: "#6b21a8", inner: "#7e22ce", text: "#6b21a8" },
  { label: "Vert", outer: "#166534", inner: "#15803d", text: "#166534" },
];

export function StampGenerator({ onGenerated }: StampGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [generated, setGenerated] = useState(false);
  const [centerText, setCenterText] = useState("BON POUR ACCORD");
  const [showDate, setShowDate] = useState(true);

  const today = new Date().toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

  function drawStamp(color = STAMP_COLORS[colorIdx]) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) / 2 - 6;

    ctx.clearRect(0, 0, W, H);

    // Outer circle
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = color.outer;
    ctx.lineWidth = 4;
    ctx.stroke();

    // Inner circle
    ctx.beginPath();
    ctx.arc(cx, cy, R - 9, 0, Math.PI * 2);
    ctx.strokeStyle = color.inner;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top arc text — "PERFORMANCE CONSULTING GROUPE"
    const topText = "PERFORMANCE CONSULTING GROUPE";
    ctx.save();
    ctx.font = "bold 11.5px Arial";
    ctx.fillStyle = color.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const topR = R - 18;
    const totalAngle = Math.PI * 0.85;
    const startAngle = -Math.PI / 2 - totalAngle / 2;
    for (let i = 0; i < topText.length; i++) {
      const angle = startAngle + (i / (topText.length - 1)) * totalAngle;
      ctx.save();
      ctx.translate(cx + topR * Math.cos(angle), cy + topR * Math.sin(angle));
      ctx.rotate(angle + Math.PI / 2);
      ctx.fillText(topText[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();

    // Bottom arc text — "SIRET 839 481 234 00019"
    const bottomText = "SIRET 839 481 234 00019";
    ctx.save();
    ctx.font = "9px Arial";
    ctx.fillStyle = color.text;
    const botR = R - 18;
    const botTotalAngle = Math.PI * 0.7;
    const botStartAngle = Math.PI / 2 - botTotalAngle / 2;
    for (let i = 0; i < bottomText.length; i++) {
      const angle = botStartAngle + (i / (bottomText.length - 1)) * botTotalAngle;
      ctx.save();
      ctx.translate(cx + botR * Math.cos(angle), cy + botR * Math.sin(angle));
      ctx.rotate(angle - Math.PI / 2);
      ctx.fillText(bottomText[i], 0, 0);
      ctx.restore();
    }
    ctx.restore();

    // Center text
    ctx.font = "bold 10px Arial";
    ctx.fillStyle = color.text;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(centerText, cx, showDate ? cy - 8 : cy);

    if (showDate) {
      // Horizontal line
      ctx.beginPath();
      ctx.moveTo(cx - 28, cy + 2);
      ctx.lineTo(cx + 28, cy + 2);
      ctx.strokeStyle = color.text;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Date
      ctx.font = "9px Arial";
      ctx.fillStyle = color.text;
      ctx.fillText(today, cx, cy + 13);
    }

    // Stars / ornaments
    ctx.font = "9px Arial";
    ctx.fillStyle = color.text;
    ctx.fillText("✦", cx - 36, cy + (showDate ? 4 : 0));
    ctx.fillText("✦", cx + 36, cy + (showDate ? 4 : 0));
  }

  useEffect(() => {
    drawStamp();
  }, [colorIdx, centerText, showDate]);

  function generate() {
    drawStamp();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL("image/png");
    onGenerated(dataUrl);
    setGenerated(true);
    setTimeout(() => setGenerated(false), 3000);
  }

  return (
    <div className="space-y-4">
      {/* Canvas preview */}
      <div className="flex justify-center">
        <canvas
          ref={canvasRef}
          width={200}
          height={200}
          className="rounded-full shadow-md border border-gray-100"
        />
      </div>

      {/* Color selector */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Couleur</p>
        <div className="flex gap-2 flex-wrap">
          {STAMP_COLORS.map((c, i) => (
            <button
              key={c.label}
              type="button"
              onClick={() => setColorIdx(i)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                colorIdx === i
                  ? "border-current shadow-sm text-white"
                  : "border-gray-200 text-gray-600 bg-white hover:border-gray-400"
              }`}
              style={colorIdx === i ? { backgroundColor: c.outer, borderColor: c.outer } : {}}
            >
              <span
                className="w-2.5 h-2.5 rounded-full inline-block"
                style={{ backgroundColor: c.outer }}
              />
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Center text */}
      <div>
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Texte central</p>
        <div className="flex gap-2 flex-wrap">
          {["BON POUR ACCORD", "APPROUVÉ", "CERTIFIÉ CONFORME", "VALIDÉ", "ORIGINAL"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setCenterText(t)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                centerText === t
                  ? "bg-[#0277BD] text-white border-[#0277BD]"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Date toggle */}
      <label className="flex items-center gap-2 cursor-pointer select-none">
        <div
          onClick={() => setShowDate((v) => !v)}
          className={`w-9 h-5 rounded-full transition-all relative ${showDate ? "bg-[#0277BD]" : "bg-gray-200"}`}
        >
          <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all ${showDate ? "left-4" : "left-0.5"}`} />
        </div>
        <span className="text-xs text-gray-600">Afficher la date du jour ({today})</span>
      </label>

      {/* Generate button */}
      <button
        type="button"
        onClick={generate}
        className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${
          generated
            ? "bg-green-600 text-white"
            : "bg-[#0277BD] text-white hover:bg-[#29D5F8]"
        }`}
      >
        {generated ? (
          <><CheckCircle size={15} /> Tampon appliqué au PDF !</>
        ) : (
          <><RefreshCw size={15} /> Appliquer ce tampon</>
        )}
      </button>
    </div>
  );
}
