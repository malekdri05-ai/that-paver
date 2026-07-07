import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calculator, Shield, CheckCircle2, Send, ChevronRight, Droplet, Layers, Leaf } from "lucide-react";

interface EstimateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MATERIAL_OPTIONS = [
  {
    id: "interlocking",
    name: "Interlocking Pavers",
    description: "Ultra-durable, premium joints, perfect for driveways & pool decks.",
    baseCostPerSqFt: 18,
    icon: Layers,
  },
  {
    id: "concrete",
    name: "Architectural Concrete Pavers",
    description: "Sleek, oversized modern blocks with tight, elegant joint lines.",
    baseCostPerSqFt: 22,
    icon: Layers,
  },
  {
    id: "flagstone",
    name: "Natural Flagstone",
    description: "Rich, textured slate & natural earth tones with premium stone grout.",
    baseCostPerSqFt: 26,
    icon: Layers,
  },
  {
    id: "synthetic_lawn",
    name: "Premium Synthetic Turf",
    description: "Lush, zero-water evergreen pairing for stone borders & lawns.",
    baseCostPerSqFt: 14,
    icon: Leaf,
  },
];

const PROJECT_TYPES = [
  { id: "driveway", name: "Heavy-Duty Driveway", multiplier: 1.1, desc: "Requires reinforced base for vehicle loads." },
  { id: "patio", name: "Custom Living Patio", multiplier: 1.0, desc: "Designed for premium pedestrian entertainment." },
  { id: "pool_deck", name: "Slip-Resistant Pool Deck", multiplier: 1.15, desc: "Heat-reflective pavers & premium edge restraints." },
  { id: "drainage", name: "Drainage-First Grading", multiplier: 1.2, desc: "Full slope correction, drain lines, and channel grates." },
];

export default function EstimateModal({ isOpen, onClose }: EstimateModalProps) {
  const [squareFootage, setSquareFootage] = useState<number>(500);
  const [selectedMaterial, setSelectedMaterial] = useState<string>("interlocking");
  const [selectedProject, setSelectedProject] = useState<string>("driveway");
  const [includeDrainage, setIncludeDrainage] = useState<boolean>(true);
  
  // Lead info
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  // Price calculations based on real Southern California installation averages
  const calculation = useMemo(() => {
    const material = MATERIAL_OPTIONS.find((m) => m.id === selectedMaterial);
    const project = PROJECT_TYPES.find((p) => p.id === selectedProject);
    
    if (!material || !project) return { min: 0, max: 0 };
    
    const costPerSqFt = material.baseCostPerSqFt * project.multiplier;
    const rawCost = squareFootage * costPerSqFt;
    
    // Custom drainage adjustment
    const drainageAdd = includeDrainage ? squareFootage * 2.5 : 0;
    const finalBase = rawCost + drainageAdd;
    
    return {
      min: Math.round(finalBase * 0.95),
      max: Math.round(finalBase * 1.08),
    };
  }, [squareFootage, selectedMaterial, selectedProject, includeDrainage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            id="estimate-modal-backdrop"
          />

          {/* Slide-over Content */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="relative h-full w-full max-w-xl bg-[#0e1013] border-l border-white/10 p-6 md:p-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
            id="estimate-modal-container"
          >
            {/* Header */}
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-white uppercase">
                      Insta-Estimate Calculator
                    </h3>
                    <p className="text-xs text-brand-muted font-sans mt-0.5">
                      Personalized 2026 Southern California Paving Projections
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 hover:bg-white/10 text-brand-muted hover:text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!isSubmitted ? (
                <div className="space-y-6">
                  {/* Step 1: Area Slider */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm font-medium text-white tracking-wide uppercase">
                        Project Coverage Area
                      </label>
                      <span className="font-mono text-base font-semibold text-brand-gold bg-brand-gold/10 px-2.5 py-0.5 rounded-md border border-brand-gold/20">
                        {squareFootage.toLocaleString()} Sq. Ft.
                      </span>
                    </div>
                    <input
                      type="range"
                      min="200"
                      max="3000"
                      step="50"
                      value={squareFootage}
                      onChange={(e) => setSquareFootage(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-gold"
                    />
                    <div className="flex justify-between text-[10px] text-brand-muted font-mono mt-1">
                      <span>200 Sq Ft (Small Patio)</span>
                      <span>1,500 Sq Ft (Medium Driveway)</span>
                      <span>3,000 Sq Ft (Full Estate)</span>
                    </div>
                  </div>

                  {/* Step 2: Choose Material */}
                  <div>
                    <label className="text-sm font-medium text-white tracking-wide uppercase block mb-3">
                      Select Paving Material
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {MATERIAL_OPTIONS.map((mat) => {
                        const IconComponent = mat.icon;
                        const isSelected = selectedMaterial === mat.id;
                        return (
                          <button
                            key={mat.id}
                            type="button"
                            onClick={() => setSelectedMaterial(mat.id)}
                            className={`p-3 text-left rounded-xl border transition-all flex flex-col justify-between h-28 cursor-pointer ${
                              isSelected
                                ? "bg-brand-gold/5 border-brand-gold text-white shadow-lg shadow-brand-gold/5"
                                : "bg-white/3 border-white/5 text-brand-muted hover:border-white/15 hover:bg-white/5"
                            }`}
                          >
                            <div className="flex justify-between items-start w-full">
                              <span className={`p-1.5 rounded-lg ${isSelected ? "bg-brand-gold/10 text-brand-gold" : "bg-white/5 text-brand-muted"}`}>
                                <IconComponent className="w-4 h-4" />
                              </span>
                              <span className="font-mono text-[11px] font-bold text-brand-gold/85">
                                ~${mat.baseCostPerSqFt}/sf
                              </span>
                            </div>
                            <div className="mt-2">
                              <p className="text-xs font-bold text-white leading-tight">{mat.name}</p>
                              <p className="text-[10px] text-brand-muted leading-tight mt-0.5 line-clamp-1">{mat.description}</p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Choose Project Category */}
                  <div>
                    <label className="text-sm font-medium text-white tracking-wide uppercase block mb-3">
                      Installation Type
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {PROJECT_TYPES.map((proj) => {
                        const isSelected = selectedProject === proj.id;
                        return (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => setSelectedProject(proj.id)}
                            className={`p-2.5 px-3.5 text-left rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                              isSelected
                                ? "bg-brand-gold/5 border-brand-gold text-white"
                                : "bg-white/3 border-white/5 text-brand-muted hover:border-white/10 hover:bg-white/5"
                            }`}
                          >
                            <div className="flex flex-col">
                              <span className="text-xs font-bold text-white">{proj.name}</span>
                              <span className="text-[10px] text-brand-muted mt-0.5">{proj.desc}</span>
                            </div>
                            <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${isSelected ? "border-brand-gold bg-brand-gold" : "border-white/20"}`}>
                              {isSelected && <span className="w-1.5 h-1.5 bg-brand-dark rounded-full" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Core Drainage Addon */}
                  <div className="bg-white/3 border border-white/5 rounded-xl p-3 flex items-center justify-between gap-4">
                    <div className="flex gap-3">
                      <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg shrink-0">
                        <Droplet className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">Include Custom Drainage Line Setup</span>
                        <span className="text-[10px] text-brand-muted block mt-0.5">Recommended for high slope grading in San Diego</span>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeDrainage}
                        onChange={(e) => setIncludeDrainage(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-brand-dark after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-gold"></div>
                    </label>
                  </div>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-4 text-center flex flex-col items-center justify-center"
                >
                  <div className="w-16 h-16 bg-brand-gold/10 border border-brand-gold/20 rounded-full flex items-center justify-center text-brand-gold mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white uppercase tracking-tight">
                    Consultation Requested
                  </h4>
                  <p className="text-sm text-brand-muted max-w-sm mt-3 leading-relaxed">
                    Thank you, <span className="text-white font-semibold">{name}</span>. We have logged your custom project blueprint. Our lead site estimator will call you at <span className="text-white font-semibold">{phone}</span> within 2 hours to confirm your free visual home design estimate.
                  </p>

                  <div className="bg-white/3 border border-white/5 rounded-xl p-4 mt-8 w-full text-left space-y-2">
                    <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                      <span className="text-brand-muted">Target Coverage:</span>
                      <span className="text-white font-mono">{squareFootage} Sq. Ft.</span>
                    </div>
                    <div className="flex justify-between text-xs border-b border-white/5 pb-2">
                      <span className="text-brand-muted">Paving Material:</span>
                      <span className="text-white">{MATERIAL_OPTIONS.find(m => m.id === selectedMaterial)?.name}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-brand-muted">Estimated Investment Range:</span>
                      <span className="text-brand-gold font-mono font-bold">${calculation.min.toLocaleString()} - ${calculation.max.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-8 text-xs text-brand-gold border-b border-brand-gold/30 hover:border-brand-gold/100 transition-colors cursor-pointer"
                  >
                    Calculate Another Area
                  </button>
                </motion.div>
              )}
            </div>

            {/* Live Pricing Footer / Contact Form */}
            {!isSubmitted && (
              <div className="mt-8 border-t border-white/10 pt-6">
                <div className="bg-brand-gold/5 border border-brand-gold/20 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold">
                      Rough Estimation Summary
                    </span>
                    <span className="text-[10px] bg-brand-gold/10 text-brand-gold font-mono px-2 py-0.5 rounded uppercase font-bold border border-brand-gold/20">
                      Fully Loaded Package
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-white">
                      ${calculation.min.toLocaleString()} - ${calculation.max.toLocaleString()}
                    </span>
                    <span className="text-xs text-brand-muted font-sans">USD</span>
                  </div>
                  <p className="text-[10px] text-brand-muted mt-1 leading-normal">
                    Includes premium edge restraints, excavation, dynamic subsurface compaction, soil grading, and final stone polymer sanding.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <p className="text-xs text-white uppercase tracking-wider font-semibold">
                    Submit Project To Lock Estimating Blueprint
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Your Name (Required)"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-white/3 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-brand-muted focus:border-brand-gold/50 outline-none transition-colors"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number (Required)"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-white/3 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-brand-muted focus:border-brand-gold/50 outline-none transition-colors"
                    />
                  </div>
                  <input
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/3 border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-brand-muted focus:border-brand-gold/50 outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-dark font-display font-bold uppercase tracking-wider text-xs py-3 rounded-lg transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-brand-gold/10 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Lock Price & Request Free Inspection
                  </button>
                  <div className="flex justify-center items-center gap-1.5 text-[10px] text-brand-muted text-center mt-1">
                    <Shield className="w-3 h-3 text-brand-gold" />
                    <span>Locked prices are fully backed by our 100% satisfaction standard</span>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
