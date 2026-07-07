import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, CheckCircle2, Shield, Layers, Droplet, Leaf, HardHat } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  title: string;
  tag: string;
  description: string;
  bullets: string[];
  image: string;
  metric: string;
  metricLabel: string;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Precision Interlocking Paver Installation",
    tag: "DRIVEWAYS & PATIOS",
    description: "Our signature service. We engineer ultra-durable, premium joints and base systems perfect for heavy vehicle driveways, high-traffic commercial pathways, and elegant living patios that stand the test of time.",
    bullets: [
      "Excavation and dynamic sub-base soil compaction",
      "Screeded sand leveling bed for pristine alignment",
      "Joint polymeric sanding to block weed growth and shifts",
      "Subsurface concrete edge restraints for locking integrity"
    ],
    image: "/src/assets/images/driveway_install_1783182625557.jpg",
    metric: "8,000+",
    metricLabel: "PSI Compressive Strength",
  },
  {
    title: "Luxury Travertine & Pool Deck Paving",
    tag: "POOL DECKS & LIVING",
    description: "Transform your pool surround into a heat-reflective, slip-resistant Mediterranean resort. We level, grade, and lay stunning travertine, limestone, or architectural concrete blocks with perfect slope tolerances.",
    bullets: [
      "Thermal-resistant stone selection (cool under Southern California sun)",
      "High-grip sandblasted finishes for maximum family wet safety",
      "Seismic joint buffers to protect pool coping and concrete shells",
      "Premium penetrating sealants to resist salt and chlorine wear"
    ],
    image: "/src/assets/images/pool_deck_paving_1783182639759.jpg",
    metric: "100%",
    metricLabel: "Slip-Resistant & Cool-Touch",
  },
  {
    title: "Advanced Laser-Graded Drainage Solutions",
    tag: "proper drainage FIRST",
    description: "A gorgeous pave job is only as good as the soil under it. We specialize in fully integrated subsurface channel drains, French drains, and surface sloping to direct heavy winter storm runoffs safely away from your foundation.",
    bullets: [
      "3D elevation laser scanning of property topography",
      "Trench-excavated solid schedule-40 PVC drainage piping",
      "Seamless inline decorative brass or polymer channel grates",
      "Silt trapping catch basins to prevent pipe blockage"
    ],
    image: "/src/assets/images/drainage_grading_1783182650672.jpg",
    metric: "0% Silt",
    metricLabel: "Ponding Silt Runoff Guarantee",
  },
  {
    title: "Geometric Stone & Synthetic Lawn Design",
    tag: "MODERN LANDSCAPES",
    description: "Get the iconic architectural digest look. We weave ultra-realistic, low-maintenance synthetic turf ribbons between oversized geometric limestone slabs to create lush, evergreen pathways and low-water yards.",
    bullets: [
      "Precision cut turf ribbons with reinforced ground spikes",
      "Premium 100oz face weight synthetic grass (pet & family safe)",
      "Multi-layer quick-drain crushed aggregate turf base",
      "Anti-microbial zero-odor infill layers"
    ],
    image: "/src/assets/images/turf_and_stone_1783182663534.jpg",
    metric: "75%",
    metricLabel: "Water Bill Reduction",
  }
];

interface ServicesSectionProps {
  onOpenEstimate: () => void;
}

export default function ServicesSection({ onOpenEstimate }: ServicesSectionProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(() => {
    const wraps = gsap.utils.toArray(".stack-card-wrap") as HTMLElement[];
    const inners = gsap.utils.toArray(".stack-card-inner") as HTMLElement[];

    wraps.forEach((wrap, i) => {
      const innerCard = inners[i];
      const tabHeight = isMobile ? 32 : 42;
      const baseTop = isMobile ? 80 : 120;
      const topOffset = baseTop + (i * tabHeight);

      // 1. Incoming card transition: smoothly scale up and slide up as the card approaches its sticky slot
      gsap.fromTo(innerCard, 
        {
          scale: 0.96,
          y: 40,
        },
        {
          scale: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            // Starts as the top of wrap enters the bottom of the viewport
            start: "top bottom",
            // Completes exactly when wrap hits its final sticky topOffset
            end: `top top+=${topOffset}`,
            scrub: 1,
          }
        }
      );

      // 2. Outgoing compression transition: for every card j after i, compress innerCard as wraps[j] stacks over it
      for (let j = i + 1; j < wraps.length; j++) {
        const nextWrap = wraps[j];
        const nextTopOffset = baseTop + (j * tabHeight);
        
        const step = j - i;
        const targetScale = 1 - step * 0.04;
        const targetBlur = step * 2;
        const targetOpacity = 1 - step * 0.15;

        gsap.to(innerCard, {
          scale: Math.max(targetScale, 0.8),
          filter: `blur(${targetBlur}px)`,
          opacity: Math.max(targetOpacity, 0.4),
          immediateRender: false,
          ease: "none",
          scrollTrigger: {
            trigger: nextWrap,
            start: `top bottom-=50`,
            end: `top top+=${nextTopOffset}`,
            scrub: 1,
          }
        });
      }
    });
  }, { dependencies: [isMobile] });

  return (
    <section 
      id="services" 
      className="relative z-20 w-full bg-[#0d0f11] border-t border-white/5 py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 mb-12 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-gold/10 border border-brand-gold/20 rounded-full mb-3">
          <HardHat className="w-3.5 h-3.5 text-brand-gold" />
          <span className="text-[9px] font-mono tracking-widest text-brand-gold uppercase font-bold">
            MASTER HARDSCAPERS
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white uppercase leading-tight">
          OUR PREMIUM <span className="text-brand-gold">SERVICES</span>
        </h2>
        <p className="text-sm sm:text-base text-brand-muted font-sans font-light mt-4 max-w-2xl leading-relaxed">
          From residential driveway overhauls to luxury resort pool decks, we design, grade, and install premium interlocking paving stones built to endure decades of load and weather.
        </p>
      </div>

      <div className="relative w-full max-w-5xl mx-auto px-4 md:px-8 pb-[10vh] md:pb-[15vh]">
        {SERVICES.map((service, index) => {
          return (
            <CardWrapper 
              key={index} 
              service={service} 
              index={index} 
              totalCards={SERVICES.length}
              onOpenEstimate={onOpenEstimate}
              isMobile={isMobile}
            />
          );
        })}
        {/* Physical spacer to ensure the last card has enough scroll room to stack perfectly */}
        <div className="h-[60vh] md:h-[75vh]" />
      </div>
    </section>
  );
}

interface CardWrapperProps {
  key?: React.Key;
  service: ServiceItem;
  index: number;
  totalCards: number;
  onOpenEstimate: () => void;
  isMobile: boolean;
}

function CardWrapper({ service, index, totalCards, onOpenEstimate, isMobile }: CardWrapperProps) {
  const tabHeight = isMobile ? 32 : 42;
  const baseTop = isMobile ? 80 : 120;
  const topOffset = baseTop + (index * tabHeight);
  // Add tight consistent margin bottoms for a sleek, uniform cinematic deck stacking rhythm
  const marginBottom = index === totalCards - 1 
    ? "0px" 
    : (isMobile ? "20vh" : "25vh");

  return (
    <div 
      className="stack-card-wrap sticky w-full"
      style={{
        top: `${topOffset}px`,
        zIndex: index + 10,
        marginBottom,
      }}
    >
      <div
        className="stack-card-inner w-full bg-[#111417] border border-white/8 rounded-3xl overflow-hidden shadow-[0_-15px_40px_rgba(0,0,0,0.8)] flex flex-col md:flex-row transition-shadow hover:shadow-brand-gold/[0.03] group h-[380px] sm:h-[420px] md:h-[460px] will-change-transform"
        style={{ transformOrigin: "top center" }}
      >
        {/* Folder Tab Header Bar */}
        <div 
          className="absolute top-0 left-0 w-full px-5 md:px-8 flex items-center bg-[#15191d] border-b border-white/5 justify-between z-20"
          style={{ height: `${tabHeight}px` }}
        >
          <span className="text-[8px] md:text-[10px] font-mono tracking-widest text-brand-gold font-bold uppercase flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold inline-block animate-pulse" />
            0{index + 1} — {service.tag}
          </span>
          <span className="text-[8px] font-mono text-brand-muted hidden sm:inline-block uppercase">
            THAT PAVERS® PREMIUM STANDARD
          </span>
        </div>

        {/* Left Side: Content Block */}
        <div 
          className="flex-1 p-5 sm:p-7 md:p-8 flex flex-col justify-between relative z-10"
          style={{ paddingTop: `${tabHeight + (isMobile ? 12 : 20)}px` }}
        >
          <div>
            <h3 className="font-display text-base sm:text-lg md:text-xl font-bold text-white uppercase tracking-tight group-hover:text-brand-gold transition-colors duration-300">
              {service.title}
            </h3>

            <p className="text-[10px] sm:text-xs text-brand-muted leading-relaxed font-sans font-light mt-2 line-clamp-2 md:line-clamp-3">
              {service.description}
            </p>

            <ul className="mt-3 md:mt-4 space-y-1 md:space-y-1.5">
              {service.bullets.slice(0, isMobile ? 2 : 4).map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2 text-[10px] sm:text-xs text-brand-muted font-sans font-light">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2">
              <div className="font-display text-base md:text-xl font-bold text-white leading-none">
                {service.metric}
              </div>
              <div className="text-[7px] md:text-[8px] font-mono tracking-wider text-brand-muted uppercase leading-tight max-w-[100px]">
                {service.metricLabel}
              </div>
            </div>

            <button
              onClick={onOpenEstimate}
              className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-brand-gold text-white hover:text-brand-dark font-display font-bold uppercase tracking-wider text-[8px] md:text-[9px] py-1.5 px-3 md:py-2 md:px-4 rounded-xl transition-all duration-300 cursor-pointer"
            >
              <span>Blueprint Cost</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Side: Showcase Image */}
        <div 
          className="hidden sm:block flex-1 relative min-h-[200px] md:min-h-full overflow-hidden"
          style={{ marginTop: `${tabHeight}px` }}
        >
          <img
            src={service.image}
            alt={service.title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111417] via-transparent to-transparent md:bg-gradient-to-r md:from-[#111417] md:via-transparent md:to-transparent" />
        </div>
      </div>
    </div>
  );
}

