import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  MapPin, 
  Check, 
  X, 
  Calendar, 
  Maximize2,
  Quote,
  ShieldCheck,
  Compass
} from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  scope: string;
  description: string;
  image: string;
  aspectImage: string; // horizontal 16:9 version
  year: string;
  column: number;
  position: "top" | "bottom" | "single";
  heightClass: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "La Jolla Coastal Estate",
    category: "Premium Paver Driveway",
    location: "La Jolla, CA",
    scope: "3,200 sq. ft. Melville pavers, custom charcoal borders, laser grade drainage.",
    description: "Designed to match the high-end contemporary lines of a coastal estate. This driveway features interlocking concrete pavers engineered to withstand heavy luxury vehicle loads while ensuring absolute zero-ponding water dispersion under major storms.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 1,
    position: "single",
    heightClass: "h-[220px] md:h-[260px]"
  },
  {
    id: 2,
    title: "Del Mar Modern Patio",
    category: "Outdoor Living Space",
    location: "Del Mar, CA",
    scope: "1,200 sq. ft. porcelain tile pavers, clean linear joints, pedestal sub-grade.",
    description: "A gorgeous luxury porcelain tile patio that integrates indoor-outdoor living seamlessly. High-density, slip-resistant, thermal-stable tiles laid on a precision concrete sub-base for a durable zero-crack patio floor.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    year: "2023",
    column: 2,
    position: "top",
    heightClass: "h-[110px] md:h-[135px]"
  },
  {
    id: 3,
    title: "Rancho Santa Fe Courtyard",
    category: "Custom Travertine Walkway",
    location: "Rancho Santa Fe, CA",
    scope: "1,800 sq. ft. French pattern travertine, polymeric joint stabilization.",
    description: "Elegant, rustic French pattern travertine pavers custom-compacted with stabilized sand. Gives an authentic, timeless Mediterranean estate appeal that naturally stays cool under the intense Southern California sun.",
    image: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1590073844006-33379778ae09?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 2,
    position: "bottom",
    heightClass: "h-[110px] md:h-[135px]"
  },
  {
    id: 4,
    title: "Coronado Luxury Pool Deck",
    category: "Heat-Resistant Pool Surround",
    location: "Coronado, CA",
    scope: "2,400 sq. ft. bullnose copings, thermal pavers, sub-deck channel drains.",
    description: "High-comfort, non-slip pool surround utilizing light-colored premium concrete pavers that minimize heat absorption. Built with custom-carved bullnose safety edges and underlying drainage to prevent salt-water pooling.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
    year: "2023",
    column: 3,
    position: "single",
    heightClass: "h-[260px] md:h-[310px]"
  },
  {
    id: 5,
    title: "Encinitas Outdoor Kitchen",
    category: "Luxury Kitchen & Dining Patio",
    location: "Encinitas, CA",
    scope: "Stacked stone barbecue island, Granite counters, Belgard Melville base.",
    description: "A complete outdoor culinary experience. Built with custom concrete core walls, wrapped in hand-laid natural ledger stone, and finished with a durable paver foundation engineered to handle heavy weight without subsidence.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 4,
    position: "single",
    heightClass: "h-[300px] md:h-[360px]"
  },
  {
    id: 6,
    title: "Carlsbad Geometric Slabs & Turf",
    category: "Turf & Concrete Ribbon Walkway",
    location: "Carlsbad, CA",
    scope: "100oz premium synthetic grass ribbons, 48x48 smooth-cast concrete slabs.",
    description: "An architectural-digest style modern backyard. Large-format custom concrete blocks are precisely spaced and aligned, surrounded by premium low-maintenance synthetic turf ribbons fitted with robust, multi-layer gravel base drains.",
    image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 5,
    position: "single",
    heightClass: "h-[300px] md:h-[360px]"
  },
  {
    id: 7,
    title: "Point Loma Retaining Walls",
    category: "Retaining Wall & Terraced Masonry",
    location: "Point Loma, CA",
    scope: "High-load retaining blocks, soil-anchor grid systems, architectural veneer.",
    description: "Engineered to secure challenging Point Loma slope topography. Features a multi-level structural block wall with high-strength drainage backing, finished in a clean modern stone veneer and integrated landscape lighting.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    year: "2023",
    column: 6,
    position: "single",
    heightClass: "h-[260px] md:h-[310px]"
  },
  {
    id: 8,
    title: "Solana Beach Apron & Joints",
    category: "Cobblestone Apron & Grouting",
    location: "Solana Beach, CA",
    scope: "Basalt cobblestones, heavy-duty polymeric joint sand, high-compaction apron.",
    description: "A high-character cobblestone driveway entry apron. Utilizing industrial-grade lock-in polymeric joint sand that prevents water penetration, weeds, and sand wash-outs, keeping the structural bond intact for decades.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 7,
    position: "top",
    heightClass: "h-[110px] md:h-[135px]"
  },
  {
    id: 9,
    title: "Poway Outdoor Living Pavilion",
    category: "Paving Base & Structure Foundations",
    location: "Poway, CA",
    scope: "1,500 sq. ft. charcoal interlocking paving, luxury gas fire table base.",
    description: "A premier outdoor pavilion with charcoal and granite-textured concrete pavers. Integrated fire-pit utility conduits and structural pad masonry designed to easily carry heavy timber pavilion columns.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    year: "2024",
    column: 7,
    position: "bottom",
    heightClass: "h-[110px] md:h-[135px]"
  },
  {
    id: 10,
    title: "Mission Hills Slabs & Walk",
    category: "Tiered Masonry Steps",
    location: "Mission Hills, CA",
    scope: "Limestone slabs, reinforced concrete core risers, matching hand-carved caps.",
    description: "Beautifully integrated multi-level entrance steps and walkway. Built with robust steel-reinforced concrete core steps, then surfaced in premium custom-carved natural limestone for a grand entrance experience.",
    image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=600&q=80",
    aspectImage: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1200&q=80",
    year: "2023",
    column: 8,
    position: "single",
    heightClass: "h-[220px] md:h-[260px]"
  }
];

interface Review {
  id: number;
  stars: number;
  quote: string;
  author: string;
  role: string;
  location: string;
  avatar: string;
}

const REVIEWS_ROW_1: Review[] = [
  {
    id: 1,
    stars: 5,
    quote: "That Pavers transformed our backyard into a five-star resort. The Melville pavers look incredibly sharp and the drainage is flawless!",
    author: "Mark T.",
    role: "Homeowner",
    location: "La Jolla",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 2,
    stars: 5,
    quote: "They are the only ICPI certified installer I trust. Zero joint shifts after a year of heavy SUVs on our driveway.",
    author: "Sarah K.",
    role: "Estate Owner",
    location: "Rancho Santa Fe",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 3,
    stars: 5,
    quote: "CSLB verified, licensed, bonded, and exceptionally professional. They delivered a flawless travertine entry walkway on time.",
    author: "Arthur M.",
    role: "Property Manager",
    location: "Del Mar",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 4,
    stars: 5,
    quote: "The heat-resistant pavers on our Coronado pool deck are incredible. It feels cool on bare feet even at midday. High-end craftsmanship!",
    author: "Jessica L.",
    role: "Architect",
    location: "Coronado",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80"
  }
];

const REVIEWS_ROW_2: Review[] = [
  {
    id: 5,
    stars: 5,
    quote: "The custom turf ribbons between geometric slabs in our Carlsbad lawn get compliments from every single guest. Exceptional layout!",
    author: "David P.",
    role: "Homeowner",
    location: "Carlsbad",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 6,
    stars: 5,
    quote: "The outdoor kitchen ledger stone matches our home perfectly. Their attention to grading and leveling is absolutely elite.",
    author: "Robert H.",
    role: "General Contractor",
    location: "Encinitas",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 7,
    stars: 5,
    quote: "Exceptional custom retaining walls. Point Loma cliffside grading is tough, but they engineered it with absolute precision.",
    author: "Carlos G.",
    role: "Structural Engineer",
    location: "Point Loma",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&q=80"
  },
  {
    id: 8,
    stars: 5,
    quote: "The team was prompt, professional, and cleaned up the site daily. Worth every single penny for this level of masonry engineering!",
    author: "Helen S.",
    role: "Property Owner",
    location: "Solana Beach",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80"
  }
];

export default function PortfolioTestimonials() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  return (
    <section id="portfolio-section" className="relative z-20 bg-[#07090b] border-t border-white/5 py-24 overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold/10 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold-dark/10 rounded-full filter blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        {/* Header Block with badge, title and description matching reference design */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 rounded-full px-4 py-1.5 bg-white/2 mb-6" id="portfolio-badge">
            <Compass className="w-3.5 h-3.5 text-brand-gold animate-spin-slow" />
            <span className="text-[10px] font-mono tracking-widest text-brand-gold font-bold uppercase">
              PORTFOLIO & RESULTS
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
            Trusted by homeowners and builders <br />
            <span className="text-brand-gold">across San Diego County</span>
          </h2>
          <p className="text-xs md:text-sm text-brand-muted mt-4 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Click on any project in our gallery to expand its detailed engineering specifications and full-resolution cinematic blueprints.
          </p>
        </div>

        {/* 1. PORTFOLIO GALLERY - Arched symmetrical layout matching reference image */}
        <div className="relative mb-28" id="portfolio-gallery-area">
          {/* Main Gallery Grid (Hidden on small screens for swipe compatibility) */}
          <div className="hidden md:flex justify-between items-center gap-3.5 max-w-6xl mx-auto h-[480px] relative px-4">
            {Array.from({ length: 8 }, (_, colIndex) => {
              const colNum = colIndex + 1;
              const colProjects = PROJECTS.filter((p) => p.column === colNum);

              // Arched vertical offset calculation
              // Mid columns are tallest and sit highest, outer ones are offset downwards
              let offsetClass = "translate-y-0";
              if (colNum === 1 || colNum === 8) offsetClass = "translate-y-16";
              else if (colNum === 2 || colNum === 7) offsetClass = "translate-y-8";
              else if (colNum === 3 || colNum === 6) offsetClass = "translate-y-2";
              else offsetClass = "-translate-y-4";

              return (
                <div 
                  key={`col-${colNum}`} 
                  className={`flex-1 flex flex-col gap-3.5 transition-transform duration-500 ${offsetClass}`}
                >
                  {colProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      onClick={() => setActiveProject(project)}
                      className={`relative rounded-[2rem] overflow-hidden group cursor-pointer border border-white/10 bg-brand-dark/40 ${project.heightClass}`}
                      whileHover={{ scale: 1.04, borderColor: "rgba(242, 176, 92, 0.4)" }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      id={`gallery-project-${project.id}`}
                    >
                      {/* Image background */}
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      {/* Dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                      
                      {/* Technical scope watermark */}
                      <div className="absolute bottom-4 inset-x-4 flex flex-col justify-end transition-opacity duration-300 group-hover:opacity-0">
                        <span className="text-[8px] font-mono tracking-wider text-brand-gold uppercase font-bold">
                          {project.category}
                        </span>
                        <h4 className="text-xs text-white font-display font-bold uppercase truncate">
                          {project.title}
                        </h4>
                      </div>

                      {/* Hover Focus Indicator overlay & small action button */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center backdrop-blur-[2px] p-4 text-center">
                        <span className="text-[8px] font-mono tracking-widest text-brand-gold uppercase font-bold mb-1">
                          {project.category}
                        </span>
                        <h4 className="text-xs text-white font-display font-bold uppercase tracking-tight mb-3 line-clamp-1">
                          {project.title}
                        </h4>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveProject(project);
                          }}
                          className="px-3.5 py-1.5 bg-brand-gold text-brand-dark text-[9px] font-mono font-bold tracking-widest uppercase rounded-full flex items-center gap-1.5 shadow-lg shadow-brand-gold/10 hover:bg-white hover:scale-105 active:scale-95 transition-all duration-200"
                        >
                          <span>DETAILS</span>
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Touch-Friendly Swipe Carousel for Mobile Screens */}
          <div className="md:hidden flex overflow-x-auto gap-4 px-4 pb-6 snap-x snap-mandatory scrollbar-none" id="portfolio-mobile-carousel">
            {PROJECTS.map((project) => (
              <div 
                key={`mobile-${project.id}`}
                className="w-[280px] shrink-0 snap-center bg-white/2 rounded-[2rem] border border-white/5 p-4 flex flex-col gap-4 cursor-pointer"
                onClick={() => setActiveProject(project)}
              >
                <div className="h-[180px] rounded-[1.5rem] overflow-hidden relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-black/60 border border-white/10 rounded-full px-2.5 py-0.5 text-[8px] font-mono text-brand-gold">
                    {project.location}
                  </div>
                </div>
                <div>
                  <span className="text-[9px] font-mono text-brand-gold uppercase tracking-wider font-bold">{project.category}</span>
                  <h4 className="text-sm font-display font-bold uppercase text-white mt-1">{project.title}</h4>
                  <p className="text-xs text-brand-muted font-sans font-light line-clamp-2 mt-1.5">{project.description}</p>
                </div>
                <button 
                  className="mt-auto w-full py-2 bg-brand-gold text-brand-dark text-[10px] font-mono font-bold tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5"
                >
                  <span>View Technical Specs</span>
                  <Maximize2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          {/* 2. CINEMATIC EXPANDED 16:9 PRESENTATION PANEL (Framer Motion Interactive) */}
          <AnimatePresence>
            {activeProject && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", damping: 25, stiffness: 180 }}
                className="absolute inset-0 z-40 bg-[#0d0f11]/97 backdrop-blur-xl rounded-[2.5rem] border border-brand-gold/20 p-5 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 justify-between shadow-2xl shadow-brand-gold/[0.05]"
                id="expanded-portfolio-panel"
              >
                {/* 16:9 Left Image Frame with glowing border */}
                <div className="flex-1 h-[220px] md:h-full rounded-[1.8rem] overflow-hidden relative border border-white/10 group">
                  <img 
                    src={activeProject.aspectImage} 
                    alt={activeProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Location badge watermark */}
                  <div className="absolute bottom-5 left-5 flex items-center gap-1.5 bg-black/60 border border-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs text-white">
                    <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                    <span className="font-sans font-light text-[11px]">{activeProject.location}</span>
                  </div>
                </div>

                {/* Right Specification Block */}
                <div className="w-full md:w-[420px] flex flex-col justify-between py-1">
                  <div>
                    {/* Header Details */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-mono text-brand-gold uppercase tracking-widest font-bold">
                        {activeProject.category}
                      </span>
                      <button 
                        onClick={() => setActiveProject(null)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/3 border border-white/10 text-[10px] text-brand-muted hover:text-white hover:bg-white/10 hover:border-brand-gold/30 transition-all font-mono font-bold tracking-wider"
                        title="Close specifications"
                      >
                        <span>CLOSE SPECS</span>
                        <X className="w-3.5 h-3.5 text-brand-gold" />
                      </button>
                    </div>

                    <h3 className="font-display text-xl md:text-2xl font-black text-white uppercase tracking-tight mb-3">
                      {activeProject.title}
                    </h3>
                    
                    <p className="text-xs md:text-sm text-brand-muted font-sans font-light leading-relaxed mb-6">
                      {activeProject.description}
                    </p>

                    {/* Technical Blueprint Specifications list */}
                    <div className="space-y-3.5 bg-white/2 border border-white/5 p-4 rounded-2xl mb-6">
                      <div className="text-[9px] font-mono tracking-widest text-brand-gold font-bold uppercase mb-2">
                        ENGINEERING SPECS
                      </div>
                      
                      <div className="flex gap-2 text-xs">
                        <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white font-medium">Scope: </strong>
                          <span className="text-brand-muted/90">{activeProject.scope}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 text-xs">
                        <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white font-medium">Core Integrity: </strong>
                          <span className="text-brand-muted/90">ICPI interlocking standards, premium polymeric joint sand compacting.</span>
                        </div>
                      </div>

                      <div className="flex gap-2 text-xs">
                        <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-white font-medium">Grading: </strong>
                          <span className="text-brand-muted/90">Laser transit surveyed grade, French or channel drainage integration.</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setActiveProject(null)}
                      className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-brand-gold/30 text-white text-[10px] font-mono font-bold tracking-widest uppercase rounded-xl flex items-center justify-center gap-1.5 transition-all mt-4"
                    >
                      <span>CLOSE & RETURN TO GALLERY</span>
                      <X className="w-3.5 h-3.5 text-brand-gold" />
                    </button>
                  </div>

                  {/* Footer Meta Row */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] font-mono text-brand-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-brand-gold" />
                      <span>COMPLETED IN {activeProject.year}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
                      <span>10-YEAR CRAFT WARRANTY</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 3. TESTIMONIALS SECTION - Double horizontal scrolling automatic loop */}
        <div className="relative border-t border-white/5 pt-20" id="reviews-marquee-area">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-mono tracking-widest text-brand-gold uppercase font-bold">
              VERIFIED RESIDENTIAL REVIEWS
            </span>
            <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white uppercase mt-2">
              The Standard of Excellence
            </h3>
            <p className="text-xs text-brand-muted mt-2 font-sans font-light">
              Real hardscaping and masonry feedback verified directly via Yelp, Google, and ICPI membership networks.
            </p>
          </div>

          {/* Marquee Row 1 (Scrolls Left) */}
          <div className="relative w-full overflow-hidden mb-6 flex py-2" id="marquee-row-1">
            <div className="animate-marquee flex gap-6">
              {/* Double array to make a seamless infinite loop */}
              {[...REVIEWS_ROW_1, ...REVIEWS_ROW_1, ...REVIEWS_ROW_1].map((review, i) => (
                <div 
                  key={`row1-${review.id}-${i}`}
                  className="w-[300px] md:w-[360px] bg-white/2 border border-white/5 rounded-3xl p-5 md:p-6 shrink-0 flex flex-col justify-between hover:border-brand-gold/20 hover:bg-[#14181c] transition-all duration-300"
                >
                  <div>
                    {/* Stars & Location Row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-0.5 text-brand-gold">
                        {Array.from({ length: review.stars }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                        ))}
                      </div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-muted uppercase flex items-center gap-1 bg-white/3 px-2 py-0.5 rounded-full">
                        <MapPin className="w-2.5 h-2.5 text-brand-gold" />
                        {review.location}, CA
                      </span>
                    </div>

                    {/* Quote text */}
                    <p className="text-xs md:text-sm text-brand-muted font-sans font-light leading-relaxed italic relative pl-4">
                      <Quote className="w-3.5 h-3.5 text-brand-gold/30 absolute left-0 top-0.5 shrink-0" />
                      "{review.quote}"
                    </p>
                  </div>

                  {/* Profile block */}
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
                    <img 
                      src={review.avatar} 
                      alt={review.author} 
                      className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="text-xs font-display font-bold text-white uppercase tracking-tight">{review.author}</h5>
                      <p className="text-[10px] text-brand-muted/70 font-mono uppercase tracking-wider">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marquee Row 2 (Scrolls Right) */}
          <div className="relative w-full overflow-hidden flex py-2" id="marquee-row-2">
            <div className="animate-marquee-reverse flex gap-6">
              {/* Double array to make a seamless infinite loop */}
              {[...REVIEWS_ROW_2, ...REVIEWS_ROW_2, ...REVIEWS_ROW_2].map((review, i) => (
                <div 
                  key={`row2-${review.id}-${i}`}
                  className="w-[300px] md:w-[360px] bg-white/2 border border-white/5 rounded-3xl p-5 md:p-6 shrink-0 flex flex-col justify-between hover:border-brand-gold/20 hover:bg-[#14181c] transition-all duration-300"
                >
                  <div>
                    {/* Stars & Location Row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-0.5 text-brand-gold">
                        {Array.from({ length: review.stars }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-brand-gold text-brand-gold" />
                        ))}
                      </div>
                      <span className="text-[9px] font-mono tracking-wider text-brand-muted uppercase flex items-center gap-1 bg-white/3 px-2 py-0.5 rounded-full">
                        <MapPin className="w-2.5 h-2.5 text-brand-gold" />
                        {review.location}, CA
                      </span>
                    </div>

                    {/* Quote text */}
                    <p className="text-xs md:text-sm text-brand-muted font-sans font-light leading-relaxed italic relative pl-4">
                      <Quote className="w-3.5 h-3.5 text-brand-gold/30 absolute left-0 top-0.5 shrink-0" />
                      "{review.quote}"
                    </p>
                  </div>

                  {/* Profile block */}
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-white/5">
                    <img 
                      src={review.avatar} 
                      alt={review.author} 
                      className="w-9 h-9 rounded-full object-cover border border-white/10 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="text-xs font-display font-bold text-white uppercase tracking-tight">{review.author}</h5>
                      <p className="text-[10px] text-brand-muted/70 font-mono uppercase tracking-wider">{review.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
