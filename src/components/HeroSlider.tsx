import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Clock3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { heroSlides } from "@/data/products";
import { Link } from "react-router-dom";

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isAutoPlaying]);

  const slide = heroSlides[current];

  const highlights = [
    { icon: ShieldCheck, label: "Certified stones" },
    { icon: Sparkles, label: "Bespoke finishing" },
    { icon: Clock3, label: "Express delivery" },
  ];

  return (
    <div
      className="relative w-full h-[92vh] min-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay - darker on left */}
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/65 via-foreground/30 to-foreground/5" />
          {/* Bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 mb-5 backdrop-blur-md">
                <span className={`h-1.5 w-1.5 rounded-full ${isAutoPlaying ? "bg-emerald-300" : "bg-amber-300"}`} />
                <p className="text-[10px] uppercase tracking-[0.25em] text-white/80">{isAutoPlaying ? "Live collection preview" : "Slider paused"}</p>
              </div>

              {/* Overline */}
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex items-center gap-3 mb-6"
              >
                <span className="w-8 h-px bg-primary/80" />
                <p className="text-primary text-[10px] tracking-[0.3em] uppercase font-medium">{slide.subtitle}</p>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6 leading-[0.95] tracking-tight"
              >
                {slide.title}
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-white/70 text-base md:text-lg mb-8 font-light leading-relaxed max-w-xl"
              >
                {slide.description}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.68 }}
                className="mb-10 grid grid-cols-1 sm:grid-cols-3 gap-2 max-w-2xl"
              >
                {highlights.map((item) => (
                  <div key={item.label} className="flex items-center gap-2 rounded-sm border border-white/15 bg-white/10 px-3 py-2 backdrop-blur-sm">
                    <item.icon className="w-3.5 h-3.5 text-primary" />
                    <span className="text-[11px] uppercase tracking-[0.16em] text-white/80">{item.label}</span>
                  </div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.75 }}
                className="flex items-center gap-4"
              >
                <Link to="/shop" className="luxury-button">{slide.cta}</Link>
                <Link
                  to="/about"
                  className="text-white/70 hover:text-white text-xs tracking-[0.2em] uppercase font-medium transition-colors flex items-center gap-2"
                >
                  Our Story
                  <span className="w-6 h-px bg-white/50" />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/25 text-white flex items-center justify-center hover:bg-white/10 hover:border-white/50 transition-all rounded-sm backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 border border-white/25 text-white flex items-center justify-center hover:bg-white/10 hover:border-white/50 transition-all rounded-sm backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-400 rounded-full ${
              i === current ? "w-6 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-6 text-white/50 text-[11px] tracking-[0.2em] font-light rounded-full border border-white/15 bg-black/20 px-3 py-1 backdrop-blur-sm">
        {String(current + 1).padStart(2, "0")} / {String(heroSlides.length).padStart(2, "0")}
      </div>
    </div>
  );
};

export default HeroSlider;
