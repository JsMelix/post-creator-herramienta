import React, { useState, useRef, useEffect } from "react";
import { 
  Sparkles, 
  Download, 
  Copy, 
  Check, 
  Upload, 
  Image as ImageIcon, 
  RefreshCw, 
  Type, 
  Sliders, 
  Code, 
  Heart, 
  Instagram, 
  Info,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  Monitor,
  Eye,
  SlidersHorizontal
} from "lucide-react";
import { toPng } from "html-to-image";

// Preset content options for the generator
interface Preset {
  id: string;
  name: string;
  badge: string;
  title1: string;
  title2: string;
  description: string;
  highlightedText: string;
  slideNumber: string;
  watermark: string;
  ringColor: string;
  imagePreset: string;
  layout: "split" | "centered" | "clean-grid";
}

const PRESETS: Preset[] = [
  {
    id: "musk-asperger",
    name: "Elon Musk (Asperger)",
    badge: "PERSPECTIVA NEURODIVERGENTE",
    title1: "ELON",
    title2: "MUSK",
    description: "Exploramos cómo el Síndrome de Asperger no es una limitación, sino el [motor algorítmico] detrás de las empresas más disruptivas del siglo XXI.",
    highlightedText: "motor algorítmico",
    slideNumber: "01 / 06",
    watermark: "@neurodiversidad.lens",
    ringColor: "#10b981", // Emerald Neon Green
    imagePreset: "skyscraper",
    layout: "split"
  },
  {
    id: "steve-disruption",
    name: "Steve Jobs (Pensamiento)",
    badge: "MENTES ALTERNATIVAS",
    title1: "STEVE",
    title2: "JOBS",
    description: "Apreciar el mundo desde una óptica de diseño puro y obsesión por el detalle. El [pensamiento no lineal] que redefinió el hardware moderno.",
    highlightedText: "pensamiento no lineal",
    slideNumber: "02 / 06",
    watermark: "@neurodiversidad.lens",
    ringColor: "#00d2ff", // Cyan Blue
    imagePreset: "abstract",
    layout: "split"
  },
  {
    id: "ada-vision",
    name: "Ada Lovelace (Cálculo)",
    badge: "MENTES HISTÓRICAS",
    title1: "ADA",
    title2: "LOVELACE",
    description: "La primera programadora del mundo vio la poesía en el análisis numérico. El [arte algorítmico] fusionado con el pensamiento poético.",
    highlightedText: "arte algorítmico",
    slideNumber: "03 / 06",
    watermark: "@neurodiversidad.lens",
    ringColor: "#ec4899", // Hot Pink
    imagePreset: "synapse",
    layout: "centered"
  }
];

const PRESET_IMAGES = [
  { id: "skyscraper", label: "Rascacielos Moderno", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600&auto=format&fit=crop" },
  { id: "synapse", label: "Red Neuronal/Sinapsis", url: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?q=80&w=600&auto=format&fit=crop" },
  { id: "cyber", label: "Cyber Punk City", url: "https://images.unsplash.com/photo-1515621061946-eff1c2a352bd?q=80&w=600&auto=format&fit=crop" },
  { id: "abstract", label: "Curvas Abstractas", url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop" },
  { id: "nebula", label: "Nebulosa Espacial", url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop" }
];

const RING_COLOR_PRESETS = [
  { name: "Cyber Green", hex: "#10b981", shadow: "rgba(16, 185, 129, 0.6)" },
  { name: "Electric Cyan", hex: "#00d2ff", shadow: "rgba(0, 210, 255, 0.6)" },
  { name: "Neon Pink", hex: "#f43f5e", shadow: "rgba(244, 63, 94, 0.6)" },
  { name: "Laser Purple", hex: "#a855f7", shadow: "rgba(168, 85, 247, 0.6)" },
  { name: "Gold Sun", hex: "#f59e0b", shadow: "rgba(245, 158, 11, 0.6)" }
];

export default function App() {
  // Content State
  const [badge, setBadge] = useState("PERSPECTIVA NEURODIVERGENTE");
  const [title1, setTitle1] = useState("ELON");
  const [title2, setTitle2] = useState("MUSK");
  const [description, setDescription] = useState(
    "Exploramos cómo el Síndrome de Asperger no es una limitación, sino el [motor algorítmico] detrás de las empresas más disruptivas del siglo XXI."
  );
  const [highlightedText, setHighlightedText] = useState("motor algorítmico");
  const [slideNumber, setSlideNumber] = useState("01 / 06");
  const [watermark, setWatermark] = useState("@neurodiversidad.lens");
  const [layout, setLayout] = useState<"split" | "centered" | "clean-grid">("split");

  // Circle Styles State
  const [circleImage, setCircleImage] = useState(PRESET_IMAGES[0].url);
  const [circleSize, setCircleSize] = useState(240); // px
  const [ringColor, setRingColor] = useState("#10b981");
  const [glowIntensity, setGlowIntensity] = useState(60); // 0-100
  const [hasOuterRing, setHasOuterRing] = useState(true);
  const [hasInnerRing, setHasInnerRing] = useState(true);
  const [isSpinning, setIsSpinning] = useState(true);
  const [spinSpeed, setSpinSpeed] = useState(12); // seconds per full rotation
  const [dashArray, setDashArray] = useState("8 4"); // dash gap
  const [bgPattern, setBgPattern] = useState<"dots" | "dark" | "gradient">("dots");

  // UI Control States
  const [activeTab, setActiveTab] = useState<"content" | "circle" | "code">("content");
  const [copiedCircleCode, setCopiedCircleCode] = useState(false);
  const [copiedFullCode, setCopiedFullCode] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Apply Preset
  const applyPreset = (preset: Preset) => {
    setBadge(preset.badge);
    setTitle1(preset.title1);
    setTitle2(preset.title2);
    setDescription(preset.description);
    setHighlightedText(preset.highlightedText);
    setSlideNumber(preset.slideNumber);
    setWatermark(preset.watermark);
    setRingColor(preset.ringColor);
    setLayout(preset.layout);

    const matchingImg = PRESET_IMAGES.find(img => img.id === preset.imagePreset);
    if (matchingImg) {
      setCircleImage(matchingImg.url);
    }
  };

  // Drag and drop image upload
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCircleImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCircleImage(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Render Description with Highlighted text (using simple regex or replace)
  const renderHighlightedDescription = (text: string, highlight: string) => {
    if (!highlight) return <span>{text}</span>;
    
    // Look for bracket highlights first [text], otherwise fallback to text replacement
    const bracketRegex = /\[(.*?)\]/g;
    if (bracketRegex.test(text)) {
      const parts = text.split(/(\[.*?\])/g);
      return parts.map((part, index) => {
        if (part.startsWith("[") && part.endsWith("]")) {
          const cleanPart = part.slice(1, -1);
          return (
            <span key={index} style={{ color: ringColor }} className="font-semibold drop-shadow-[0_0_10px_rgba(16,185,129,0.2)]">
              {cleanPart}
            </span>
          );
        }
        return <span key={index}>{part}</span>;
      });
    }

    // Fallback to exact match of highlight string
    const escapedHighlight = highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`(${escapedHighlight})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} style={{ color: ringColor }} className="font-semibold">
          {part}
        </span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  // Export 1:1 image using html-to-image
  const exportImage = async () => {
    if (!canvasRef.current) return;
    setExporting(true);
    try {
      // Small timeout to allow active states/animations to pause or stabilize
      await new Promise((resolve) => setTimeout(resolve, 300));
      
      const dataUrl = await toPng(canvasRef.current, {
        quality: 1.0,
        pixelRatio: 2, // Double pixel ratio for stunning crisp 1080px resolution
        width: 600,
        height: 600,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
        }
      });
      
      const link = document.createElement("a");
      link.download = `instagram-post-${title1.toLowerCase() || 'post'}-1-1.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to export image", err);
    } finally {
      setExporting(false);
    }
  };

  // Generate pure HTML & CSS just for the glowing circle
  const getCircleHTMLCode = () => {
    return `<!-- CÍRCULO CON DOBLE ANILLO Y GLOW NEÓN -->
<div class="relative flex items-center justify-center" style="width: ${circleSize}px; height: ${circleSize}px;">
  ${hasOuterRing ? `<!-- Anillo Exterior Discontinuo (Dashed) Giratorio -->
  <div class="absolute inset-0 rounded-full border-2 border-dashed ${isSpinning ? 'animate-spin' : ''}" 
       style="border-color: ${ringColor}; 
              border-style: dashed; 
              stroke-dasharray: ${dashArray};
              animation-duration: ${spinSpeed}s; 
              filter: drop-shadow(0 0 ${glowIntensity / 10}px ${ringColor});">
  </div>` : ''}

  ${hasInnerRing ? `<!-- Anillo Interior Sólido Resplandeciente -->
  <div class="absolute rounded-full border-2" 
       style="inset: ${hasOuterRing ? '10px' : '0px'};
              border-color: ${ringColor}; 
              box-shadow: 0 0 ${glowIntensity / 3}px ${ringColor}, inset 0 0 ${glowIntensity / 5}px ${ringColor};">
  </div>` : ''}

  <!-- Contenedor de la Imagen Recortada -->
  <div class="absolute overflow-hidden rounded-full bg-[#111827]" 
       style="inset: ${hasOuterRing ? (hasInnerRing ? '20px' : '10px') : (hasInnerRing ? '10px' : '0px')};">
    <img src="${circleImage.startsWith('data:') ? '/* [Tu Imagen Base64 o URL] */' : circleImage}" 
         alt="Featured Portrait" 
         class="h-full w-full object-cover" />
  </div>
</div>

<!-- Estilo Opcional de Animación si no usas Tailwind CSS -->
<style>
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  .animate-spin {
    animation: spin ${spinSpeed}s linear infinite;
  }
</style>`;
  };

  // Generate complete Card HTML Code
  const getFullCardHTMLCode = () => {
    return `<!-- CONTENEDOR 1:1 DE INSTAGRAM (1080x1080px o responsivo) -->
<div class="relative w-full aspect-square bg-[#0a0e17] text-white overflow-hidden font-sans p-10 flex flex-col justify-between"
     style="background-image: ${bgPattern === 'dots' ? 'radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px); background-size: 24px 24px;' : 'none'};">
  
  <!-- Línea decorativa superior -->
  <div class="absolute top-0 left-0 right-0 h-[1px] bg-white/10"></div>
  
  <!-- Encabezado / Diapositiva -->
  <div class="flex justify-between items-center text-xs tracking-widest text-slate-400 font-mono">
    <span>${badge}</span>
    <span>${slideNumber}</span>
  </div>

  <!-- Contenido Principal -->
  <div class="grid grid-cols-12 gap-6 items-center my-auto">
    <!-- Texto Izquierda -->
    <div class="col-span-7 flex flex-col justify-center pr-2">
      <span class="text-xs uppercase tracking-widest font-semibold mb-2" style="color: ${ringColor};">
        ${badge}
      </span>
      <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight leading-none mb-4 font-display">
        <span class="block text-white">${title1}</span>
        <span class="block text-white/90">${title2}</span>
      </h1>
      <p class="text-sm text-slate-300 leading-relaxed font-light">
        ${description.replace('[', '').replace(']', '')}
      </p>
    </div>

    <!-- Círculo Derecha -->
    <div class="col-span-5 flex justify-center items-center">
      <!-- Círculo Resplandeciente -->
      <div class="relative flex items-center justify-center" style="width: ${circleSize * 0.8}px; height: ${circleSize * 0.8}px;">
        <div class="absolute inset-0 rounded-full border border-dashed animate-spin" 
             style="border-color: ${ringColor}; animation-duration: ${spinSpeed}s; filter: drop-shadow(0 0 6px ${ringColor});"></div>
        <div class="absolute rounded-full border" 
             style="inset: 6px; border-color: ${ringColor}; box-shadow: 0 0 15px ${ringColor};"></div>
        <div class="absolute overflow-hidden rounded-full bg-[#111827]" style="inset: 12px;">
          <img src="YOUR_IMAGE_URL" class="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  </div>

  <!-- Pie de página -->
  <div class="flex justify-between items-center pt-2">
    <span class="text-xs font-mono text-slate-500">${watermark}</span>
    <div class="flex space-x-1.5">
      <div class="w-2 h-2 rounded-full" style="background-color: ${ringColor};"></div>
      <div class="w-2 h-2 rounded-full bg-slate-700"></div>
      <div class="w-2 h-2 rounded-full bg-slate-700"></div>
      <div class="w-2 h-2 rounded-full bg-slate-700"></div>
    </div>
  </div>

  <!-- Línea decorativa inferior -->
  <div class="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10"></div>
</div>`;
  };

  const copyToClipboard = (text: string, type: "circle" | "full") => {
    navigator.clipboard.writeText(text);
    if (type === "circle") {
      setCopiedCircleCode(true);
      setTimeout(() => setCopiedCircleCode(false), 2000);
    } else {
      setCopiedFullCode(true);
      setTimeout(() => setCopiedFullCode(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b13] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      {/* Header Premium */}
      <header className="border-b border-slate-800/80 bg-[#0a0f1d] px-6 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/10">
            <Instagram className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-white tracking-tight flex items-center gap-2">
              Instagram 1:1 Post Creator 
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-mono border border-emerald-500/20">Pro</span>
            </h1>
            <p className="text-xs text-slate-400">Recrea, edita y exporta posts cuadrados premium con círculos de neón</p>
          </div>
        </div>

        {/* Presets Rápidos */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-slate-400 hidden sm:inline-block">Presets de Ejemplo:</span>
          <div className="flex gap-1">
            {PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className="text-xs bg-slate-800/80 hover:bg-slate-700 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700/60 transition duration-150 flex items-center gap-1.5"
              >
                <Sparkles className="w-3 h-3 text-emerald-400" />
                {p.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 max-w-[1500px] w-full mx-auto">
        
        {/* COLUMNA IZQUIERDA: CONTROLES (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Tabs del Panel de Control */}
          <div className="flex bg-[#0a0f1d] p-1.5 rounded-xl border border-slate-800/80">
            <button
              onClick={() => setActiveTab("content")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition duration-150 ${
                activeTab === "content"
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Type className="w-4 h-4" />
              Contenido
            </button>
            <button
              onClick={() => setActiveTab("circle")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition duration-150 ${
                activeTab === "circle"
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Sliders className="w-4 h-4" />
              Diseño del Círculo
            </button>
            <button
              onClick={() => setActiveTab("code")}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-2 transition duration-150 ${
                activeTab === "code"
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Code className="w-4 h-4" />
              Ver Código HTML
            </button>
          </div>

          {/* CUERPO DEL PANEL DE CONTROL */}
          <div className="bg-[#0a0f1d] rounded-2xl border border-slate-800/80 p-6 shadow-xl flex-1 flex flex-col justify-between min-h-[480px]">
            
            {/* TAB 1: CONTENIDO */}
            {activeTab === "content" && (
              <div className="space-y-5 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white tracking-wide uppercase">Editar Contenido</h3>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => {
                        setLayout("split");
                      }}
                      className={`px-2.5 py-1 text-[11px] rounded-md border font-medium ${
                        layout === "split"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Layout Dividido
                    </button>
                    <button
                      onClick={() => {
                        setLayout("centered");
                      }}
                      className={`px-2.5 py-1 text-[11px] rounded-md border font-medium ${
                        layout === "centered"
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                          : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Centrado
                    </button>
                  </div>
                </div>

                {/* Badge text */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Etiqueta Superior (Badge)</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition font-sans"
                    placeholder="PERSPECTIVA NEURODIVERGENTE"
                  />
                </div>

                {/* Title 1 and 2 */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Título Línea 1</label>
                    <input
                      type="text"
                      value={title1}
                      onChange={(e) => setTitle1(e.target.value)}
                      className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition font-display font-bold uppercase"
                      placeholder="ELON"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Título Línea 2</label>
                    <input
                      type="text"
                      value={title2}
                      onChange={(e) => setTitle2(e.target.value)}
                      className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition font-display font-bold uppercase"
                      placeholder="MUSK"
                    />
                  </div>
                </div>

                {/* Body Text */}
                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-xs font-medium text-slate-400">Párrafo Principal</label>
                    <span className="text-[10px] text-slate-500">Usa [palabras] para resaltarlas</span>
                  </div>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                    className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition leading-relaxed font-sans"
                    placeholder="Exploramos cómo el Síndrome de Asperger no es..."
                  />
                </div>

                {/* Slide index & ID */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Número de Slide</label>
                    <input
                      type="text"
                      value={slideNumber}
                      onChange={(e) => setSlideNumber(e.target.value)}
                      className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition font-mono"
                      placeholder="01 / 06"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1.5">Firma / Instagram ID</label>
                    <input
                      type="text"
                      value={watermark}
                      onChange={(e) => setWatermark(e.target.value)}
                      className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500 transition font-mono"
                      placeholder="@username"
                    />
                  </div>
                </div>

                {/* Background Pattern switch */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2">Diseño del Fondo</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: "dots", label: "Malla de Puntos" },
                      { id: "dark", label: "Gris Liso Oscuro" },
                      { id: "gradient", label: "Fondo Gradiente" }
                    ].map((pattern) => (
                      <button
                        key={pattern.id}
                        type="button"
                        onClick={() => setBgPattern(pattern.id as any)}
                        className={`text-xs py-2 px-1.5 rounded-lg border font-medium text-center transition ${
                          bgPattern === pattern.id
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : "border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {pattern.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: PERSONALIZAR CÍRCULO */}
            {activeTab === "circle" && (
              <div className="space-y-5 animate-fadeIn">
                <h3 className="text-sm font-semibold text-white tracking-wide uppercase mb-3">Estilizar Anillos y Glow</h3>

                {/* Upload or Choose Preset Image */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-2">Imagen Dentro del Círculo</label>
                  
                  {/* Preset Grid */}
                  <div className="grid grid-cols-5 gap-2 mb-3">
                    {PRESET_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => setCircleImage(img.url)}
                        className={`relative rounded-lg overflow-hidden h-10 border transition ${
                          circleImage === img.url ? "border-emerald-400 scale-95 ring-2 ring-emerald-400/20" : "border-slate-700 hover:border-slate-500"
                        }`}
                        title={img.label}
                      >
                        <img src={img.url} alt={img.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>

                  {/* Drag and Drop Zone */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl p-3.5 text-center transition ${
                      dragActive 
                        ? "border-emerald-400 bg-emerald-500/5 text-emerald-300" 
                        : "border-slate-800 bg-slate-900/60 hover:bg-slate-900 text-slate-400"
                    }`}
                  >
                    <div className="flex flex-col items-center justify-center space-y-1">
                      <Upload className="w-5 h-5 text-slate-500" />
                      <p className="text-xs">Arrastra una imagen o</p>
                      <label className="text-xs text-emerald-400 hover:text-emerald-300 cursor-pointer font-medium underline">
                        sube un archivo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Ring Color preset picker */}
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Color del Neón</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {RING_COLOR_PRESETS.map((color) => (
                      <button
                        key={color.hex}
                        type="button"
                        onClick={() => setRingColor(color.hex)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-md text-xs border font-medium transition"
                        style={{
                          borderColor: ringColor === color.hex ? color.hex : "rgba(148, 163, 184, 0.12)",
                          backgroundColor: ringColor === color.hex ? `${color.hex}15` : "#0f172a",
                          color: ringColor === color.hex ? color.hex : "#94a3b8"
                        }}
                      >
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color.hex }}></span>
                        {color.name}
                      </button>
                    ))}
                  </div>
                  {/* Hex Color Custom */}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-slate-500">Color personalizado:</span>
                    <input
                      type="color"
                      value={ringColor}
                      onChange={(e) => setRingColor(e.target.value)}
                      className="w-8 h-8 rounded cursor-pointer border border-slate-700 bg-transparent"
                    />
                    <input
                      type="text"
                      value={ringColor}
                      onChange={(e) => setRingColor(e.target.value)}
                      className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-slate-200 font-mono w-24"
                    />
                  </div>
                </div>

                {/* Circle Size Slider */}
                <div>
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-1.5">
                    <span>Tamaño del Círculo</span>
                    <span className="font-mono text-slate-300">{circleSize}px</span>
                  </div>
                  <input
                    type="range"
                    min={180}
                    max={280}
                    value={circleSize}
                    onChange={(e) => setCircleSize(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 bg-slate-800 rounded-lg appearance-none h-1.5"
                  />
                </div>

                {/* Glow Intensity Slider */}
                <div>
                  <div className="flex justify-between items-center text-xs text-slate-400 mb-1.5">
                    <span>Intensidad del Glow Neón</span>
                    <span className="font-mono text-slate-300">{glowIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={glowIntensity}
                    onChange={(e) => setGlowIntensity(parseInt(e.target.value))}
                    className="w-full accent-emerald-400 bg-slate-800 rounded-lg appearance-none h-1.5"
                  />
                </div>

                {/* Toggles for rings and animation */}
                <div className="bg-slate-900/50 p-3.5 rounded-xl border border-slate-800/80 space-y-3.5">
                  
                  {/* Outer Ring Toggle */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-medium block text-slate-200">Anillo Exterior Discontinuo</span>
                      <span className="text-[10px] text-slate-500">Línea rotatoria estilo radar</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasOuterRing}
                        onChange={(e) => setHasOuterRing(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-white"></div>
                    </label>
                  </div>

                  {hasOuterRing && (
                    <>
                      {/* Spin rotation speed */}
                      <div>
                        <div className="flex justify-between items-center text-[11px] text-slate-400 mb-1">
                          <span>Velocidad de Giro</span>
                          <span className="font-mono text-slate-300">{spinSpeed}s / vuelta</span>
                        </div>
                        <input
                          type="range"
                          min={4}
                          max={30}
                          value={spinSpeed}
                          onChange={(e) => setSpinSpeed(parseInt(e.target.value))}
                          className="w-full accent-emerald-400 bg-slate-800 rounded-lg appearance-none h-1"
                        />
                      </div>

                      {/* Dash array spacing */}
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">Separación de Puntos (Dashed)</label>
                        <select
                          value={dashArray}
                          onChange={(e) => setDashArray(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs text-slate-300 font-mono"
                        >
                          <option value="6 4">Fino (6px línea, 4px espacio)</option>
                          <option value="12 6">Medio (12px línea, 6px espacio)</option>
                          <option value="18 10">Grande (18px línea, 10px espacio)</option>
                          <option value="4 15">Estrellas Separadas (4px línea, 15px espacio)</option>
                        </select>
                      </div>
                    </>
                  )}

                  {/* Inner Ring Toggle */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/40">
                    <div>
                      <span className="text-xs font-medium block text-slate-200">Anillo Interior Sólido</span>
                      <span className="text-[10px] text-slate-500">Línea brillante de contención</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={hasInnerRing}
                        onChange={(e) => setHasInnerRing(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500 peer-checked:after:bg-white"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: VER CÓDIGO HTML */}
            {activeTab === "code" && (
              <div className="space-y-5 animate-fadeIn flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-white tracking-wide uppercase">Código HTML del Círculo</h3>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Tailwind CSS Compatible</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">
                    Este fragmento de HTML recrea exactamente el círculo con anillos de neón y efecto de brillo (glow).
                  </p>
                  
                  {/* Code Container */}
                  <div className="relative">
                    <pre className="bg-[#05080f] text-slate-300 text-[11px] p-3 rounded-xl border border-slate-800 overflow-x-auto max-h-[160px] font-mono leading-relaxed">
                      <code>{getCircleHTMLCode()}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(getCircleHTMLCode(), "circle")}
                      className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                      title="Copiar código del círculo"
                    >
                      {copiedCircleCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs font-semibold text-white tracking-wide uppercase">HTML Completo de la Tarjeta</h3>
                    <span className="text-[10px] text-slate-400 font-mono">1080x1080</span>
                  </div>
                  
                  <div className="relative">
                    <pre className="bg-[#05080f] text-slate-300 text-[11px] p-3 rounded-xl border border-slate-800 overflow-x-auto max-h-[140px] font-mono leading-relaxed">
                      <code>{getFullCardHTMLCode()}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(getFullCardHTMLCode(), "full")}
                      className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                      title="Copiar código de la tarjeta"
                    >
                      {copiedFullCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Footer de info del panel */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center space-x-2.5 text-xs text-slate-400 bg-slate-900/10 p-2 rounded-xl">
              <Info className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {activeTab === "circle" 
                  ? "Puedes modificar el tamaño, color de la luz y velocidad de giro del círculo de forma interactiva." 
                  : activeTab === "code" 
                    ? "¡Copia estos estilos y pégalos directamente en tus diapositivas o tu sitio web!" 
                    : "Usa corchetes [ejemplo] en tu párrafo para darle el estilo verde de neurodiversidad."}
              </span>
            </div>

          </div>
        </div>

        {/* COLUMNA DERECHA: INTERFAZ PREVIEW INSTAGRAM (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-center items-center space-y-6">
          
          {/* Header de Visualización */}
          <div className="w-full max-w-[500px] flex justify-between items-center px-2">
            <div className="flex items-center space-x-2">
              <Monitor className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-medium text-slate-400">Vista Previa Real 1:1</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Resolución de descarga: 1080 x 1080 px</span>
            </div>
          </div>

          {/* EL CUADRANTE DE LA IMAGEN 1:1 (DISEÑO PARA INSTAGRAM) */}
          <div className="relative group">
            
            {/* Glowing boundary element behind card */}
            <div 
              className="absolute -inset-1.5 rounded-3xl opacity-30 group-hover:opacity-40 blur-xl transition duration-500"
              style={{ backgroundColor: ringColor }}
            ></div>

            {/* The 1:1 Square Frame - Pixel Perfect rendering target */}
            <div
              id="instagram-card-canvas"
              ref={canvasRef}
              className="relative w-full max-w-[480px] aspect-square bg-[#0a0e17] text-white overflow-hidden p-8 flex flex-col justify-between select-none shadow-2xl rounded-2xl border border-slate-800/60"
              style={{
                width: "480px",
                height: "480px",
                backgroundImage: bgPattern === "dots" 
                  ? "radial-gradient(rgba(255, 255, 255, 0.08) 1.5px, transparent 1.5px)" 
                  : bgPattern === "gradient" 
                    ? `radial-gradient(circle at top right, ${ringColor}1a, transparent 70%), radial-gradient(circle at bottom left, #05080f, #0a0e17)` 
                    : "none",
                backgroundSize: bgPattern === "dots" ? "24px 24px" : "auto",
                backgroundColor: "#0a0e17"
              }}
            >
              {/* Premium top horizontal layout line divider */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/10"></div>
              
              {/* Top Meta info */}
              <div className="flex justify-between items-center text-[10px] tracking-widest text-slate-400 font-mono font-medium relative z-10">
                <span className="opacity-95">{badge}</span>
                <span className="opacity-75">{slideNumber}</span>
              </div>

              {/* CARD CORE BODY */}
              {layout === "split" ? (
                // LAYOUT A: SPLIT (SCREENSHOT INSPIRED)
                <div className="grid grid-cols-12 gap-4 items-center my-auto relative z-10">
                  
                  {/* Left block */}
                  <div className="col-span-7 flex flex-col justify-center pr-2">
                    <span 
                      className="text-[10px] font-mono tracking-widest uppercase font-bold mb-1.5" 
                      style={{ color: ringColor }}
                    >
                      {badge}
                    </span>
                    <h1 className="text-3xl font-black tracking-tight leading-[0.9] mb-4 uppercase font-display">
                      <span className="block text-white text-3xl font-extrabold">{title1}</span>
                      <span className="block text-white text-3xl font-extrabold">{title2}</span>
                    </h1>
                    <p className="text-xs text-slate-300 leading-relaxed font-light">
                      {renderHighlightedDescription(description, highlightedText)}
                    </p>
                  </div>

                  {/* Right block: Glowing Circle Container */}
                  <div className="col-span-5 flex justify-center items-center">
                    <div 
                      className="relative flex items-center justify-center transition-all duration-300"
                      style={{ 
                        width: `${circleSize * 0.72}px`, 
                        height: `${circleSize * 0.72}px` 
                      }}
                    >
                      {/* Spinning Outer Ring (Dashed) */}
                      {hasOuterRing && (
                        <div 
                          className={`absolute inset-0 rounded-full border-2 border-dashed`}
                          style={{ 
                            borderColor: ringColor,
                            strokeDasharray: dashArray,
                            animation: isSpinning ? `spin ${spinSpeed}s linear infinite` : "none",
                            filter: `drop-shadow(0 0 ${glowIntensity / 15}px ${ringColor})`
                          }}
                        ></div>
                      )}

                      {/* Glowing Inner Ring (Solid) */}
                      {hasInnerRing && (
                        <div 
                          className="absolute rounded-full border-2"
                          style={{ 
                            inset: hasOuterRing ? "8px" : "0px",
                            borderColor: ringColor,
                            boxShadow: `0 0 ${glowIntensity / 4}px ${ringColor}, inset 0 0 ${glowIntensity / 6}px ${ringColor}`
                          }}
                        ></div>
                      )}

                      {/* Centered Masked Image */}
                      <div 
                        className="absolute overflow-hidden rounded-full bg-[#111827] shadow-inner"
                        style={{ 
                          inset: hasOuterRing ? (hasInnerRing ? "15px" : "8px") : (hasInnerRing ? "8px" : "0px") 
                        }}
                      >
                        <img 
                          src={circleImage} 
                          alt="Selected Portrait" 
                          className="h-full w-full object-cover transition duration-300 scale-105 group-hover:scale-110"
                        />
                      </div>
                    </div>
                  </div>

                </div>
              ) : (
                // LAYOUT B: CENTERED BANNER (IMAGE 1 INSPIRED, REDESIGNED IN 1:1)
                <div className="flex flex-col items-center text-center my-auto px-2 relative z-10">
                  
                  {/* Glowing neon circle as centered badge behind or top */}
                  <div 
                    className="relative flex items-center justify-center mb-5 transition-all duration-300"
                    style={{ 
                      width: `${circleSize * 0.6}px`, 
                      height: `${circleSize * 0.6}px` 
                    }}
                  >
                    {hasOuterRing && (
                      <div 
                        className="absolute inset-0 rounded-full border-2 border-dashed"
                        style={{ 
                          borderColor: ringColor,
                          strokeDasharray: dashArray,
                          animation: isSpinning ? `spin ${spinSpeed}s linear infinite` : "none",
                          filter: `drop-shadow(0 0 ${glowIntensity / 15}px ${ringColor})`
                        }}
                      ></div>
                    )}
                    {hasInnerRing && (
                      <div 
                        className="absolute rounded-full border-2"
                        style={{ 
                          inset: hasOuterRing ? "8px" : "0px",
                          borderColor: ringColor,
                          boxShadow: `0 0 ${glowIntensity / 4}px ${ringColor}`
                        }}
                      ></div>
                    )}
                    <div 
                      className="absolute overflow-hidden rounded-full bg-[#111827]"
                      style={{ 
                        inset: hasOuterRing ? (hasInnerRing ? "15px" : "8px") : (hasInnerRing ? "8px" : "0px") 
                      }}
                    >
                      <img src={circleImage} alt="Portrait Centered" className="h-full w-full object-cover" />
                    </div>
                  </div>

                  {/* Badge pill */}
                  <span 
                    className="text-[9px] font-bold tracking-widest text-white px-3 py-1 rounded-full mb-3 uppercase shadow-md inline-block"
                    style={{ 
                      background: `linear-gradient(135deg, ${ringColor}cc, #1e1b4b)`
                    }}
                  >
                    {badge}
                  </span>

                  {/* Oblique big display text */}
                  <h1 className="text-3xl font-black italic tracking-wide leading-none mb-3 uppercase text-white font-display">
                    {title1} {title2}
                  </h1>

                  {/* Description paragraph */}
                  <p className="text-xs text-slate-300 font-light leading-relaxed max-w-[340px]">
                    {renderHighlightedDescription(description, highlightedText)}
                  </p>
                </div>
              )}

              {/* Bottom footer bar */}
              <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono relative z-10 pt-2">
                <span>{watermark}</span>
                {/* Dots indicator with highlight */}
                <div className="flex space-x-1">
                  {[0, 1, 2, 3, 4, 5].map((dotIndex) => (
                    <div
                      key={dotIndex}
                      className="w-1.5 h-1.5 rounded-full transition duration-300"
                      style={{
                        backgroundColor: dotIndex === 0 ? ringColor : "rgba(255, 255, 255, 0.15)",
                        boxShadow: dotIndex === 0 ? `0 0 6px ${ringColor}` : "none"
                      }}
                    ></div>
                  ))}
                </div>
              </div>

              {/* Premium bottom horizontal layout line divider */}
              <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/10"></div>
            </div>

          </div>

          {/* Action buttons (Export and Instructions) */}
          <div className="w-full max-w-[480px] flex flex-col space-y-3">
            <button
              onClick={exportImage}
              disabled={exporting}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 active:scale-[0.99] disabled:opacity-50 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2.5 transition duration-150 text-sm"
            >
              {exporting ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Procesando Imagen HD...
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  Exportar Post Cuadrado (PNG 1080px)
                </>
              )}
            </button>
            
            {/* Guide Info */}
            <div className="bg-slate-900/40 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
              <div className="p-1 rounded bg-slate-800 text-emerald-400 shrink-0 mt-0.5">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-white">¿Por qué usar este editor interactivo?</h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Exporta una imagen real de alta definición (<span className="text-slate-200 font-medium">1080x1080 píxeles</span>) optimizada para la cuadrícula de Instagram, preservando el gradiente y brillo del círculo neón sin pérdidas de resolución.
                </p>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* Footer minimalista */}
      <footer className="mt-auto border-t border-slate-800/80 bg-[#060a14] py-5 px-6 flex justify-between items-center text-xs text-slate-500">
        <p>© 2026 Neurodiversidad Lens. Creado con amor para Instagram.</p>
        <p className="flex items-center gap-1">
          Diseñado con <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> para creadores digitales.
        </p>
      </footer>

      {/* Injected custom keyframe style specifically for rotation animation */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-out forwards;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
