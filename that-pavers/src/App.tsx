import { useState, useEffect } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { 
  Star, 
  Phone, 
  ArrowRight, 
  MapPin, 
  Shield, 
  Droplet, 
  Layers, 
  Check, 
  ArrowUpRight,
  Menu,
  X,
  Compass
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);
import EstimateModal from "./components/EstimateModal";
import ServicesSection from "./components/ServicesSection";
import PortfolioTestimonials from "./components/PortfolioTestimonials";
import ScrollExpandMedia from "./components/ui/scroll-expansion-hero";

const backgroundImage = "/src/assets/images/paving_hero_background_1783111549228.jpg";

const PROOF_ITEMS = [
  {
    metric: "100%",
    label: "Grade Drainage",
    desc: "100% laser-graded sub-base prevents water ponding and structural block sinking under heavy rainfall.",
    tag: "GRADED TO GRADE"
  },
  {
    metric: "CSLB",
    label: "Licensed Pro",
    desc: "California State License #1038472. Bonded, fully insured, and vetted to secure premium residential builds.",
    tag: "CSLB APPROVED"
  },
  {
    metric: "Zero",
    label: "Joint Shift",
    desc: "ICPI certified locking joint techniques. Heavy dynamic sand compaction secures blocks tightly against shifts.",
    tag: "ICPI STANDARD"
  },
  {
    metric: "10 Yrs",
    label: "Craft Warranty",
    desc: "Fully backed edge-restraint and polymeric sand warranty. Built once, guaranteed for a full decade.",
    tag: "10-YEAR ASSURANCE"
  }
];

export default function App() {
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop Header Animation
      gsap.fromTo(
        "#main-header",
        {
          paddingTop: "0px",
          paddingBottom: "0px",
          paddingLeft: "0px",
          paddingRight: "0px",
        },
        {
          paddingTop: "12px",
          paddingBottom: "12px",
          paddingLeft: "24px",
          paddingRight: "24px",
          scrollTrigger: {
            trigger: "#rest-of-content",
            start: "top-=450 top",
            end: "top-=150 top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        "#header-nav-container",
        {
          maxWidth: "100%",
          borderRadius: "0px",
          borderWidth: "0px 0px 1px 0px",
          borderColor: "rgba(255, 255, 255, 0.08)",
          backgroundColor: "rgba(13, 15, 17, 0.45)",
          backdropFilter: "blur(8px)",
          boxShadow: "0px 0px 0px rgba(0,0,0,0)",
          y: 0,
          paddingTop: "16px",
          paddingBottom: "16px",
          paddingLeft: "48px",
          paddingRight: "48px",
        },
        {
          maxWidth: "1150px", // Spacious to ensure all items fit beautifully on one line
          borderRadius: "9999px",
          borderWidth: "1px",
          borderColor: "rgba(242, 176, 92, 0.25)",
          backgroundColor: "rgba(13, 15, 17, 0.85)",
          backdropFilter: "blur(16px)",
          boxShadow: "0 12px 40px -12px rgba(0, 0, 0, 0.7)",
          y: 6,
          paddingTop: "8px", // Slimmer and thinner padding as requested!
          paddingBottom: "8px",
          paddingLeft: "24px",
          paddingRight: "24px",
          scrollTrigger: {
            trigger: "#rest-of-content",
            start: "top-=450 top",
            end: "top-=150 top",
            scrub: 1,
          },
        }
      );
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile Header Animation
      gsap.fromTo(
        "#main-header",
        {
          paddingTop: "0px",
          paddingBottom: "0px",
          paddingLeft: "0px",
          paddingRight: "0px",
        },
        {
          paddingTop: "10px",
          paddingBottom: "10px",
          paddingLeft: "10px",
          paddingRight: "10px",
          scrollTrigger: {
            trigger: "#rest-of-content",
            start: "top-=450 top",
            end: "top-=150 top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        "#header-nav-container",
        {
          maxWidth: "100%",
          borderRadius: "0px",
          borderWidth: "0px 0px 1px 0px",
          borderColor: "rgba(255, 255, 255, 0.08)",
          backgroundColor: "rgba(13, 15, 17, 0.45)",
          backdropFilter: "blur(8px)",
          boxShadow: "0px 0px 0px rgba(0,0,0,0)",
          y: 0,
          paddingTop: "14px",
          paddingBottom: "14px",
          paddingLeft: "16px",
          paddingRight: "16px",
        },
        {
          maxWidth: "100%",
          borderRadius: "9999px",
          borderWidth: "1px",
          borderColor: "rgba(242, 176, 92, 0.2)",
          backgroundColor: "rgba(13, 15, 17, 0.85)",
          backdropFilter: "blur(16px)",
          boxShadow: "0 8px 30px rgba(0, 0, 0, 0.6)",
          y: 4,
          paddingTop: "8px", // Slim and thin height!
          paddingBottom: "8px",
          paddingLeft: "16px",
          paddingRight: "16px",
          scrollTrigger: {
            trigger: "#rest-of-content",
            start: "top-=450 top",
            end: "top-=150 top",
            scrub: 1,
          },
        }
      );
    });
  }, []);

  // Quick action to trigger calling
  const handleDial = () => {
    window.location.href = "tel:+16197496007";
  };

  return (
    <div className="relative min-h-screen bg-[#0d0f11] overflow-x-clip selection:bg-brand-gold selection:text-brand-dark" id="app-root">
      {/* 2. FLOATING HEADER / NAVIGATION */}
      <header className="fixed top-0 inset-x-0 z-40" id="main-header">
        <div 
          className="w-full max-w-full mx-auto flex flex-row flex-nowrap items-center justify-between whitespace-nowrap"
          id="header-nav-container"
        >
          {/* Logo Brand Title */}
          <div className="flex flex-row flex-nowrap items-center gap-2 shrink-0">
            <Compass className="w-4 h-4 text-brand-gold shrink-0" />
            <span className="font-display text-sm md:text-base font-bold tracking-wider text-white uppercase flex items-center whitespace-nowrap">
              THAT PAVERS<span className="text-brand-gold font-sans ml-0.5 text-[10px]">®</span>
              <span className="hidden md:inline text-[9px] font-mono tracking-widest text-white/50 border-l border-white/10 pl-2 ml-2">THE STANDARD</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden lg:flex flex-row flex-nowrap items-center gap-5 xl:gap-8 text-[11px] font-medium uppercase tracking-widest text-brand-muted shrink-0">
            <a href="#standards" className="hover:text-white hover:text-brand-gold transition-colors whitespace-nowrap">Our Story</a>
            <a href="#services" className="hover:text-white hover:text-brand-gold transition-colors whitespace-nowrap">Our Services</a>
            <a href="#materials" className="hover:text-white hover:text-brand-gold transition-colors whitespace-nowrap">Paving Materials</a>
            <a href="#company" className="hover:text-white hover:text-brand-gold transition-colors whitespace-nowrap">Company Profile</a>
          </nav>

          {/* CTA & Call Out */}
          <div className="hidden sm:flex flex-row flex-nowrap items-center gap-4 shrink-0">
            <button 
              onClick={handleDial}
              className="flex flex-row flex-nowrap items-center gap-1.5 text-[11px] font-mono font-bold text-white hover:text-brand-gold transition-colors cursor-pointer shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>(619) 749-6007</span>
            </button>
            <button
              onClick={() => setIsEstimateOpen(true)}
              className="bg-white hover:bg-brand-gold hover:text-brand-dark text-brand-dark font-display font-bold uppercase tracking-wider text-[10px] px-4.5 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-black/10 cursor-pointer shrink-0"
            >
              Get Free Estimate
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex sm:hidden flex-row flex-nowrap items-center gap-2 shrink-0">
            <button
              onClick={() => setIsEstimateOpen(true)}
              className="bg-white text-brand-dark font-display font-bold uppercase tracking-wider text-[9px] px-3.5 py-1.5 rounded-full cursor-pointer shrink-0"
            >
              Estimate
            </button>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-white hover:text-brand-gold transition-colors cursor-pointer shrink-0"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`sm:hidden absolute top-20 inset-x-4 bg-[#0d0f11]/95 backdrop-blur-md border border-white/5 rounded-2xl p-5 shadow-2xl transition-all duration-300 ${
          mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}>
          <div className="flex flex-col gap-4 text-xs font-semibold uppercase tracking-wider text-brand-muted">
            <a href="#standards" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-white/5 hover:text-white">The Standard</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-white/5 hover:text-white">Our Services</a>
            <a href="#materials" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-white/5 hover:text-white">Paving Materials</a>
            <a href="#company" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-white/5 hover:text-white">Company Profile</a>
            <div className="pt-3 flex flex-col gap-3">
              <button 
                onClick={() => { handleDial(); setMobileMenuOpen(false); }}
                className="flex items-center gap-2 font-mono text-xs text-white"
              >
                <Phone className="w-3.5 h-3.5 text-brand-gold" />
                <span>(619) 749-6007</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 3. PREMIUM CINEMATIC SCROLL EXPANDING HERO */}
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc={backgroundImage}
        bgImageSrc={backgroundImage}
        title="THAT PAVERS"
        date="SAN DIEGO County"
        scrollToExpand="SCROLL TO EXPAND"
        textBlend={false}
        headingNode={
          <div className="flex flex-col items-center gap-6 md:gap-8">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white uppercase leading-none">
              DESIGNED FOR LIFE.<br />
              <span className="text-brand-gold">BUILT FOR GENERATIONS.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#d0d0d0] border-[#8d7979] leading-relaxed font-sans font-normal max-w-2xl mx-auto">
              San Diego County’s custom hardscaping authority. We engineer premier interlocking stone driveways, pool decks, and synthetic turf solutions. Standard-grade stone, integrated custom drainage lines, and precision grade restraints are baked into our craft.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-center">
              <button
                onClick={() => setIsEstimateOpen(true)}
                className="relative bg-brand-gold hover:bg-brand-gold/90 text-brand-dark font-display font-bold uppercase tracking-widest text-xs md:text-[13px] py-4.5 px-9 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 group shadow-xl shadow-brand-gold/15 cursor-pointer w-full sm:w-auto overflow-hidden active:scale-[0.98]"
              >
                <span className="relative z-10">Get Instant Estimate</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-white/10 transition-transform duration-500 ease-out" />
              </button>
              <button
                onClick={handleDial}
                className="relative bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-brand-gold/45 font-display font-bold uppercase tracking-widest text-xs md:text-[13px] py-4.5 px-9 rounded-full transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer w-full sm:w-auto active:scale-[0.98]"
              >
                <Phone className="w-4 h-4 text-brand-gold" />
                <span>Call Specialty Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white/40" />
              </button>
            </div>
          </div>
        }
        smallTextNode={
          <>
            {/* Redesigned Rating Badge */}
            <div className="flex items-center gap-2.5 bg-white/3 border border-white/5 px-4.5 py-2.5 rounded-2xl mx-auto mt-4">
              <div className="flex items-center gap-0.5 text-brand-gold">
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                <Star className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
              </div>
              <span className="text-[10px] md:text-xs font-mono font-bold text-white tracking-widest uppercase">
                5.0 Rated Masonry & Paving Specialist in San Diego
              </span>
            </div>

            {/* Highlights Mini Row */}
            <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-3 pt-4 border-t border-white/5 w-full text-xs text-brand-muted font-sans">
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Excavation & Grade Drainage Included</span>
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Heavy Duty Joint Polymeric Sanding</span>
              </span>
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-gold shrink-0" />
                <span>Full Local Warranty Guarantee</span>
              </span>
            </div>
          </>
        }
      >

        {/* 4. PROVEN STANDARDS & METRICS SECTION */}
        <section id="standards" className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-20 bg-[#0d0f11] border-t border-white/5">
          {/* Title & Subtitle block */}
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-brand-gold uppercase">
              Proven Standards for San Diego Properties
            </h2>
            <p className="text-xs md:text-sm text-brand-muted mt-2 leading-relaxed font-sans max-w-lg">
              Heavy-duty load durability, zero-ponding water grading, and absolute interlocking precision — fully verified.
            </p>
          </div>

          {/* 2-Row Card Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROOF_ITEMS.map((item, index) => {
              const isHovered = hoveredCol === index;
              const isAnyHovered = hoveredCol !== null;
              return (
                <motion.div
                  key={`desc-${index}`}
                  onMouseEnter={() => setHoveredCol(index)}
                  onMouseLeave={() => setHoveredCol(null)}
                  className={`p-5 md:p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between bg-white/2 cursor-pointer h-36 ${
                    isHovered 
                      ? "border-brand-gold/30 bg-[#14181c] scale-[1.02] z-10 shadow-xl shadow-brand-gold/[0.02]" 
                      : isAnyHovered 
                        ? "border-white/5 opacity-40 scale-[0.98]" 
                        : "border-white/5 opacity-100"
                  }`}
                >
                  <span className="text-[9px] font-mono tracking-widest text-brand-gold font-bold uppercase">
                    {item.tag}
                  </span>
                  <p className="text-xs text-brand-muted leading-relaxed font-sans font-light mt-3">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {PROOF_ITEMS.map((item, index) => {
              const isHovered = hoveredCol === index;
              const isAnyHovered = hoveredCol !== null;
              return (
                <motion.div
                  key={`metric-${index}`}
                  onMouseEnter={() => setHoveredCol(index)}
                  onMouseLeave={() => setHoveredCol(null)}
                  className={`rounded-2xl border transition-all duration-300 flex flex-col justify-center items-center h-44 relative overflow-hidden cursor-pointer ${
                    isHovered 
                      ? "border-brand-gold/30 scale-[1.02] z-10 bg-[#14181c] shadow-2xl shadow-brand-gold/[0.04]" 
                      : isAnyHovered 
                        ? "border-white/5 opacity-40 scale-[0.98]" 
                        : "border-white/5 opacity-100 bg-white/[0.01]"
                  }`}
                  style={{
                    background: isHovered 
                      ? "radial-gradient(circle at 50% 115%, rgba(242, 176, 92, 0.15), transparent 70%), radial-gradient(rgba(255, 255, 255, 0.08) 1.2px, transparent 1.2px) 0 0 / 14px 14px" 
                      : "none"
                  }}
                >
                  {!isHovered && (
                    <div className="absolute inset-0 opacity-15 pointer-events-none" style={{
                      backgroundImage: "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
                      backgroundSize: "14px 14px"
                    }} />
                  )}

                  <div className="text-center z-10 px-4">
                    <div className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase transition-colors duration-300 ${
                      isHovered ? "text-brand-gold" : "text-white/20"
                    }`}>
                      {item.metric}
                    </div>
                    <div className={`text-[10px] font-mono tracking-widest uppercase mt-2 font-medium transition-colors duration-300 ${
                      isHovered ? "text-white" : "text-brand-muted"
                    }`}>
                      {item.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Brand Accreditations Footer Section */}
          <div className="mt-16 pt-8 border-t border-white/5 text-center">
            <p className="text-[10px] font-mono tracking-widest text-brand-muted uppercase mb-6">
              Official Accreditations & Partnerships
            </p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 opacity-60 hover:opacity-80 transition-opacity duration-300">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-brand-gold fill-brand-gold" />
                <span className="text-xs font-display font-bold tracking-wider text-white">YELP 5.0 RATED</span>
              </div>
              <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                <Shield className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-display font-bold tracking-wider text-white">CSLB APPROVED #1038472</span>
              </div>
              <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                <Layers className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-display font-bold tracking-wider text-white">ICPI MEMBER INSTALLER</span>
              </div>
              <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                <Compass className="w-4 h-4 text-brand-gold" />
                <span className="text-xs font-display font-bold tracking-wider text-white">HOUZZ VERIFIED</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. STICKY STACKING SERVICES SECTION */}
        <ServicesSection onOpenEstimate={() => setIsEstimateOpen(true)} />

        {/* 5.5. CINEMATIC PORTFOLIO & REVIEWS SECTION */}
        <PortfolioTestimonials />

        {/* 6. PREMIUM BRAND FOOTER */}
        <footer className="relative z-30 bg-[#0a0c0e] border-t border-white/5 py-12 md:py-16 text-center text-brand-muted font-sans text-xs">
          <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-white tracking-widest text-sm uppercase">THAT PAVERS®</span>
                <span className="text-white/20">|</span>
                <span className="text-[9px] font-mono tracking-widest text-brand-gold font-bold">EST. 2014</span>
              </div>
              <p className="text-[11px] text-brand-muted/70 font-sans font-light max-w-sm mt-1">
                San Diego County’s Custom Hardscaping Authority. Engineered to last, designed for generations.
              </p>
            </div>
            <div className="text-[11px] text-brand-muted font-light max-w-md md:text-right flex flex-col md:items-end gap-1">
              <div className="flex items-center gap-2 text-white/50 text-[10px] font-mono">
                <Shield className="w-3.5 h-3.5 text-brand-gold" />
                <span>LICENSED & INSURED • CSLB #1038472</span>
              </div>
              <p className="mt-1">© {new Date().getFullYear()} That Pavers. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </ScrollExpandMedia>

      {/* 7. INTERACTIVE CALCULATOR SLIDE-OVER */}
      <EstimateModal
        isOpen={isEstimateOpen}
        onClose={() => setIsEstimateOpen(false)}
      />
    </div>
  );
}
