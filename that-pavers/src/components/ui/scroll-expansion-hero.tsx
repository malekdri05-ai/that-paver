import React, {
  useEffect,
  useRef,
  useState,
  ReactNode,
} from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ScrollExpandMediaProps {
  mediaType?: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  textBlend?: boolean;
  headingNode?: ReactNode;
  smallTextNode?: ReactNode;
  children?: ReactNode;
}

const ScrollExpandMedia = ({
  mediaType = 'video',
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  textBlend,
  headingNode,
  smallTextNode,
  children,
}: ScrollExpandMediaProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isMobileState, setIsMobileState] = useState<boolean>(false);
  const [windowSize, setWindowSize] = useState({ width: 1200, height: 800 });

  // Track viewport size for accurate layout pixel transformations
  useEffect(() => {
    const handleResize = () => {
      setIsMobileState(window.innerWidth < 768);
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Set up native scroll tracking of the scroll track container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Smooth out scroll progress using spring physics for ultimate luxury feel
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 26,
    stiffness: 80,
    mass: 0.6,
    restDelta: 0.001,
  });

  // 1. CARD DIMENSION INTERPOLATIONS (Smoothly expands to fill the viewport)
  // Animation completes much earlier (at 0.25) to lock the fully expanded state longer!
  const cardWidth = useTransform(
    smoothProgress,
    [0, 0.25],
    [isMobileState ? 285 : 420, windowSize.width]
  );
  const cardHeight = useTransform(
    smoothProgress,
    [0, 0.25],
    [isMobileState ? 380 : 540, windowSize.height]
  );
  const cardBorderRadius = useTransform(
    smoothProgress,
    [0.10, 0.25],
    ['24px', '0px']
  );

  // 2. TEXT TRANSLATION INTERPOLATIONS (Titles split and slide off-screen smoothly by 0.25)
  const titleLeftX = useTransform(
    smoothProgress,
    [0, 0.25],
    ['0vw', isMobileState ? '-120vw' : '-70vw']
  );
  const titleRightX = useTransform(
    smoothProgress,
    [0, 0.25],
    ['0vw', isMobileState ? '120vw' : '70vw']
  );

  // 3. EDITORIAL TEXT & METADATA OPACITY (Fades out quickly on scroll)
  const editorialOpacity = useTransform(smoothProgress, [0, 0.10], [1, 0]);
  const editorialYLeft = useTransform(smoothProgress, [0, 0.10], [0, -30]);
  const editorialYRight = useTransform(smoothProgress, [0, 0.10], [0, 30]);

  // 4. BACKGROUND BLUR BLENDING (Fades out as card expands)
  const bgBlurOpacity = useTransform(smoothProgress, [0, 0.20], [1, 0]);

  // 5. INNER MEDIA TRANSFORMS (Subtle parallax zoom-out effect inside the card)
  const innerMediaScale = useTransform(smoothProgress, [0, 0.25], [1.15, 1.0]);
  const innerOverlayOpacity = useTransform(smoothProgress, [0, 0.25], [0.65, 0.25]);

  // 6. CONTENT OVERLAY REVEALS (Split reveals for heading and small text)
  // Heading fades in early as the card expands
  const headingOpacity = useTransform(smoothProgress, [0.08, 0.28], [0, 1]);
  const headingY = useTransform(smoothProgress, [0.08, 0.28], [30, 0]);

  // Small text (narratives, CTAs, details) fades in only once the image is almost/fully visible
  const smallTextOpacity = useTransform(smoothProgress, [0.32, 0.52], [0, 1]);
  const smallTextY = useTransform(smoothProgress, [0.32, 0.52], [25, 0]);

  // Fallback pitch transforms if custom slots are not utilized
  const pitchOpacity = useTransform(smoothProgress, [0.32, 0.52], [0, 1]);
  const pitchY = useTransform(smoothProgress, [0.32, 0.52], [40, 0]);
  const pitchScale = useTransform(smoothProgress, [0.32, 0.52], [0.96, 1]);

  // Split children so the first child (the landing pitch section) renders overlay-style
  const childrenArray = React.Children.toArray(children);
  const pitchChild = childrenArray[0];
  const restChildren = childrenArray.slice(1);

  const firstWord = title ? title.split(' ')[0] : '';
  const restOfTitle = title ? title.split(' ').slice(1).join(' ') : '';

  return (
    <div ref={containerRef} className='relative w-full bg-[#0d0f11]' id='expand-hero-container'>
      {/* SCROLL TRACK: Increased to 560vh for an even more deliberate, luxury delay before scroll-away */}
      <div className='relative h-[560vh] w-full' id='hero-scroll-track'>
        
        {/* STICKY VIEWPORT: Remains locked in the screen while card expands */}
        <div className='sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#0d0f11]'>
          
          {/* A. Cinematic Blurred Focus-Pull Background Image */}
          <motion.div
            className='absolute inset-0 z-0 h-full w-full pointer-events-none'
            style={{ opacity: bgBlurOpacity }}
          >
            <img
              src={bgImageSrc}
              alt='Atmospheric Backdrop'
              className='w-screen h-screen object-cover object-center filter blur-md scale-105 opacity-40'
              referrerPolicy='no-referrer'
            />
            <div className='absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90' />
          </motion.div>

          {/* B. Luxury Editorial Metadata (Fades away on scroll) */}
          <motion.div
            style={{ opacity: editorialOpacity, y: editorialYLeft }}
            className='absolute top-24 md:top-28 inset-x-8 md:inset-x-16 justify-between items-center text-[10px] font-mono tracking-widest text-brand-gold font-bold uppercase hidden sm:flex z-20 pointer-events-none'
          >
            <span>ESTABLISHED 2014</span>
            <span>SAN DIEGO COUNTY, CA</span>
            <span>MASONRY LICENSE #1038472</span>
          </motion.div>

          {/* C. Left Side Narrative Block (Fades away on scroll) */}
          <motion.div
            style={{ opacity: editorialOpacity, x: useTransform(smoothProgress, [0, 0.25], [0, -45]) }}
            className='absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 max-w-[250px] hidden lg:flex flex-col gap-3 text-left z-20 pointer-events-none'
          >
            <span className='text-brand-gold font-mono text-[9px] tracking-widest uppercase font-bold'>01 / DISCIPLINE</span>
            <h3 className='font-display text-base text-white uppercase font-bold tracking-tight leading-snug'>MASONRY & LAND-ART</h3>
            <p className='text-[11px] text-brand-muted/80 leading-relaxed font-sans font-light'>
              Every joint is polymeric-sanded; every grade is transit-level measured. We don't just lay interlocking stone; we sculpt the permanent boundaries of your estate.
            </p>
          </motion.div>

          {/* D. Right Side Technical Block (Fades away on scroll) */}
          <motion.div
            style={{ opacity: editorialOpacity, x: useTransform(smoothProgress, [0, 0.25], [0, 45]) }}
            className='absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 max-w-[250px] hidden lg:flex flex-col gap-3 text-right items-end z-20 pointer-events-none'
          >
            <span className='text-brand-gold font-mono text-[9px] tracking-widest uppercase font-bold'>02 / ENDURANCE</span>
            <h3 className='font-display text-base text-white uppercase font-bold tracking-tight leading-snug'>THE PACIFIC STANDARD</h3>
            <p className='text-[11px] text-brand-muted/80 leading-relaxed font-sans font-light'>
              Engineered with heavy sub-base geotextiles and robust edge restraints to resist heavy vehicle loads and easily withstand Southern California's shifting subgrades.
            </p>
          </motion.div>

          {/* E. Scroll Indicator (Fades away on scroll) */}
          <motion.div
            style={{ opacity: useTransform(smoothProgress, [0, 0.18], [1, 0]), y: useTransform(smoothProgress, [0, 0.18], [0, 25]) }}
            className='absolute bottom-10 flex flex-col items-center gap-2 z-20 pointer-events-none'
          >
            <span className='text-white/60 font-mono text-[9px] tracking-widest uppercase font-medium animate-pulse'>
              {scrollToExpand || 'SCROLL TO DISCOVER'}
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className='w-1.5 h-1.5 bg-brand-gold rounded-full'
            />
          </motion.div>

          {/* F. CENTERING EXPANDING MEDIA CARD */}
          <motion.div
            className='absolute z-10 overflow-hidden'
            style={{
              width: cardWidth,
              height: cardHeight,
              borderRadius: cardBorderRadius,
              boxShadow: '0px 25px 60px rgba(0, 0, 0, 0.85)',
            }}
          >
            {/* Inner Media Element with Scale-Down Zoom Effect */}
            <motion.div className='w-full h-full relative' style={{ scale: innerMediaScale }}>
              {mediaType === 'video' ? (
                mediaSrc.includes('youtube.com') || mediaSrc.includes('youtu.be') ? (
                  <div className='relative w-full h-full pointer-events-none'>
                    <iframe
                      width='100%'
                      height='100%'
                      src={
                        mediaSrc.includes('embed')
                          ? mediaSrc +
                            (mediaSrc.includes('?') ? '&' : '?') +
                            'autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1'
                          : mediaSrc.replace('watch?v=', 'embed/') +
                            '?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1&playlist=' +
                            mediaSrc.split('v=')[1]
                      }
                      className='w-full h-full border-0'
                      allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                      allowFullScreen
                    />
                    <div className='absolute inset-0 z-10 pointer-events-none' />
                  </div>
                ) : (
                  <div className='relative w-full h-full pointer-events-none'>
                    <video
                      src={mediaSrc}
                      poster={posterSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload='auto'
                      className='w-full h-full object-cover'
                      controls={false}
                      disablePictureInPicture
                      disableRemotePlayback
                    />
                    <div className='absolute inset-0 z-10 pointer-events-none' />
                  </div>
                )
              ) : (
                <img
                  src={mediaSrc}
                  alt={title || 'Media content'}
                  className='w-full h-full object-cover'
                  referrerPolicy='no-referrer'
                />
              )}

              {/* Inner ambient overlay to elevate contrast of overlaid text */}
              <motion.div
                className='absolute inset-0 bg-black'
                style={{ opacity: innerOverlayOpacity }}
              />
            </motion.div>
          </motion.div>

          {/* G. GIANT SPLITTING DISPLAY TITLES */}
          <div
            className={`flex items-center justify-center text-center gap-2 md:gap-5 w-full absolute z-20 flex-col pointer-events-none ${
              textBlend ? 'mix-blend-difference' : 'mix-blend-normal'
            }`}
          >
            <motion.h2
              className='text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black text-white tracking-tighter uppercase leading-none'
              style={{ x: titleLeftX }}
            >
              {firstWord}
            </motion.h2>
            <motion.h2
              className='text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-black text-brand-gold tracking-tighter uppercase leading-none'
              style={{ x: titleRightX }}
            >
              {restOfTitle}
            </motion.h2>
          </div>

          {/* H. REVEALING MAIN PITCH CONTENT (Fades in over full-bleed media) */}
          <div className='absolute inset-0 flex items-center justify-center z-30 pointer-events-auto'>
            {headingNode && smallTextNode ? (
              <div className="max-w-7xl mx-auto px-6 md:px-8 pt-24 pb-16 md:pt-40 md:pb-16 flex flex-col items-center justify-center text-center mt-12 md:mt-16">
                <div className="max-w-3xl flex flex-col items-center gap-6 md:gap-8">
                  {/* 1. Heading Reveal (Early and smooth) */}
                  <motion.div
                    style={{ opacity: headingOpacity, y: headingY }}
                    className="w-full"
                  >
                    {headingNode}
                  </motion.div>

                  {/* 2. Small Text & CTA Reveal (Only once background is fully expanded and clear) */}
                  <motion.div
                    style={{ opacity: smallTextOpacity, y: smallTextY }}
                    className="flex flex-col items-center gap-6 md:gap-8 w-full"
                  >
                    {smallTextNode}
                  </motion.div>
                </div>
              </div>
            ) : (
              <motion.div
                style={{ opacity: pitchOpacity, y: pitchY, scale: pitchScale }}
                className="w-full flex items-center justify-center"
              >
                {pitchChild}
              </motion.div>
            )}
          </div>

        </div>
      </div>

      {/* REST OF THE WEBSITE: Flows naturally below the scroll track with perfect document scroll */}
      <div className='relative z-20 bg-[#0d0f11]' id='rest-of-content'>
        {restChildren}
      </div>
    </div>
  );
};

export default ScrollExpandMedia;
