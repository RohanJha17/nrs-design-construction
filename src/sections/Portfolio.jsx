import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Maximize2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  User,
  Building2,
  Clock,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import {
  PROJECT_CATEGORIES,
  PROJECTS_DATA,
  TRUSTED_BRANDS,
} from '../data/portfolio';
import { getWhatsAppUrl } from '../data/company';
import { smoothScrollToId } from '../utils/smoothScroll';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const sliderRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [activeCategory, updateScrollState]);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowRight') {
        const len = selectedProject.gallery?.length || 1;
        setActiveImageIdx((prev) => (prev + 1) % len);
      } else if (e.key === 'ArrowLeft') {
        const len = selectedProject.gallery?.length || 1;
        setActiveImageIdx((prev) => (prev - 1 + len) % len);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    setActiveImageIdx(0);
  };

  const scrollCards = (direction) => {
    if (!sliderRef.current) return;
    const scrollAmount = sliderRef.current.clientWidth * 0.84;
    sliderRef.current.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section id="portfolio" className="py-16 md:py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          dark
          number="04"
          eyebrow="Showcase"
          titleBold="WORK THAT"
          titleItalic="speaks"
          subtitle="A curated showcase of residential villas, commercial spaces, and architectural blueprints."
        />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-primary shadow-md shadow-accent/25'
                    : 'bg-secondary/60 text-surface/75 hover:bg-secondary hover:text-surface border border-surface/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid (Desktop) / Horizontal Carousel (Mobile & Tablet) */}
        <div className="relative">
          <button
            type="button"
            aria-label="Previous project"
            disabled={!canScrollLeft}
            onClick={() => scrollCards(-1)}
            className="lg:hidden absolute -left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/90 border border-accent/50 text-accent hover:bg-accent hover:text-primary disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-primary/90 disabled:hover:text-accent flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            aria-label="Next project"
            disabled={!canScrollRight}
            onClick={() => scrollCards(1)}
            className="lg:hidden absolute -right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-primary/90 border border-accent/50 text-accent hover:bg-accent hover:text-primary disabled:opacity-25 disabled:cursor-not-allowed disabled:hover:bg-primary/90 disabled:hover:text-accent flex items-center justify-center shadow-lg backdrop-blur-sm transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            ref={sliderRef}
            onScroll={updateScrollState}
            className="flex lg:grid lg:grid-cols-3 gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 lg:pb-0"
          >
            {filteredProjects.map((project, index) => {
              const badgeColor =
                project.category === 'Completed'
                  ? 'bg-accent text-primary'
                  : project.category === 'Ongoing'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-secondary/90 text-accent border border-accent/40';

              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
                  onClick={() => openProjectModal(project)}
                  className="group relative shrink-0 w-[85%] sm:w-[48%] lg:w-auto snap-center rounded-2xl bg-secondary/35 border border-surface/10 hover:border-accent/55 hover:-translate-y-1.5 hover:shadow-[0_14px_40px_-10px_rgba(198,161,91,0.28)] transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"
                      />
                      <span
                        className={`absolute top-3.5 left-3.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow ${badgeColor}`}
                      >
                        {project.category}
                      </span>
                      <span className="absolute bottom-3 right-3.5 inline-flex items-center gap-1.5 bg-primary/85 backdrop-blur-sm border border-surface/15 text-surface text-[11px] font-bold px-2.5 py-1 rounded-full">
                        <Maximize2 className="w-3 h-3 text-accent" />
                        {project.area}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-accent font-semibold uppercase tracking-wider mb-2">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          {project.location}
                        </span>
                        <span className="text-surface/50">{project.scope}</span>
                      </div>

                      <h3 className="text-lg font-bold text-surface group-hover:text-accent transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-xs text-surface/65 mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Bottom CTA */}
                  <div className="px-5 sm:px-6 pb-5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProjectModal(project);
                      }}
                      className="w-full pt-4 border-t border-surface/10 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-surface/75 group-hover:text-accent transition-colors duration-300 cursor-pointer"
                    >
                      <span>See This Project</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Trusted Material Partners Marquee */}
        <div className="mt-14 pt-8 border-t border-surface/10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-surface/45 mb-5">
            Materials &amp; Brands We Build With
          </p>
          <div className="overflow-hidden">
            <div className="animate-marquee items-center">
              {[...TRUSTED_BRANDS, ...TRUSTED_BRANDS].map((brand, i) => (
                <div key={`${brand}-${i}`} className="flex items-center shrink-0">
                  <span className="text-xs sm:text-sm font-bold tracking-wider text-surface/55 hover:text-accent transition-colors px-6 sm:px-8 whitespace-nowrap">
                    {brand}
                  </span>
                  <span aria-hidden="true" className="w-1 h-1 rounded-full bg-accent/60 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Project Details Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-primary border border-accent/35 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-primary/90 border border-surface/20 hover:border-accent text-surface hover:text-accent flex items-center justify-center shadow-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Interactive Image Gallery */}
                <div className="lg:col-span-7 bg-secondary/40 p-4 sm:p-5 flex flex-col gap-3">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-secondary">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={selectedProject.gallery?.[activeImageIdx] || selectedProject.image}
                        src={selectedProject.gallery?.[activeImageIdx] || selectedProject.image}
                        alt={`${selectedProject.title} view ${activeImageIdx + 1}`}
                        initial={{ opacity: 0.4 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.25 }}
                        className="w-full h-full object-cover"
                      />
                    </AnimatePresence>

                    {/* Gallery Prev / Next Arrows */}
                    {(selectedProject.gallery?.length || 0) > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous image"
                          onClick={() =>
                            setActiveImageIdx(
                              (prev) =>
                                (prev - 1 + selectedProject.gallery.length) %
                                selectedProject.gallery.length
                            )
                          }
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/80 border border-accent/40 text-accent hover:bg-accent hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next image"
                          onClick={() =>
                            setActiveImageIdx(
                              (prev) => (prev + 1) % selectedProject.gallery.length
                            )
                          }
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-primary/80 border border-accent/40 text-accent hover:bg-accent hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded-full bg-primary/85 border border-surface/15 text-[11px] font-mono text-surface/85">
                          {activeImageIdx + 1} / {selectedProject.gallery.length}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Thumbnail Strip */}
                  {(selectedProject.gallery?.length || 0) > 1 && (
                    <div className="grid grid-cols-3 gap-2.5">
                      {selectedProject.gallery.map((imgSrc, idx) => (
                        <button
                          key={`${imgSrc}-${idx}`}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          className={`relative aspect-[16/10] rounded-lg overflow-hidden border transition-all cursor-pointer ${
                            activeImageIdx === idx
                              ? 'border-accent ring-2 ring-accent/40 opacity-100'
                              : 'border-surface/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={imgSrc}
                            alt={`${selectedProject.title} thumbnail ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: Full Project Specifications & CTA */}
                <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3 pr-8">
                      <span className="px-2.5 py-0.5 rounded-full bg-accent text-primary text-[10px] font-bold uppercase tracking-wider">
                        {selectedProject.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-accent font-semibold">
                        <MapPin className="w-3.5 h-3.5" />
                        {selectedProject.location}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-surface leading-tight">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-surface/70 mt-2.5 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    {/* 2x2 Key Project Metadata */}
                    <div className="grid grid-cols-2 gap-2.5 mt-4">
                      <div className="rounded-xl bg-secondary/45 border border-surface/10 p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-surface/50">
                          <User className="w-3 h-3 text-accent" />
                          <span>Built For</span>
                        </div>
                        <div className="text-xs font-bold text-surface mt-0.5 leading-snug">
                          {selectedProject.client}
                        </div>
                      </div>

                      <div className="rounded-xl bg-secondary/45 border border-surface/10 p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-surface/50">
                          <Building2 className="w-3 h-3 text-accent" />
                          <span>Project Type</span>
                        </div>
                        <div className="text-xs font-bold text-surface mt-0.5 leading-snug">
                          {selectedProject.projectType}
                        </div>
                      </div>

                      <div className="rounded-xl bg-secondary/45 border border-surface/10 p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-surface/50">
                          <Maximize2 className="w-3 h-3 text-accent" />
                          <span>Built-Up Area</span>
                        </div>
                        <div className="text-xs font-bold text-surface mt-0.5">
                          {selectedProject.area}
                        </div>
                      </div>

                      <div className="rounded-xl bg-secondary/45 border border-surface/10 p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-surface/50">
                          <Clock className="w-3 h-3 text-accent" />
                          <span>Timeline</span>
                        </div>
                        <div className="text-xs font-bold text-surface mt-0.5 leading-snug">
                          {selectedProject.duration}
                        </div>
                      </div>
                    </div>

                    {/* Key Highlights */}
                    {selectedProject.highlights?.length > 0 && (
                      <div className="mt-4 space-y-1.5">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-surface/50 mb-1.5">
                          Key Highlights
                        </div>
                        {selectedProject.highlights.map((item) => (
                          <div key={item} className="flex items-center gap-2 text-xs text-surface/80">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Modal Action Buttons */}
                  <div className="flex flex-col gap-2.5 pt-3 border-t border-surface/10">
                    <a
                      href={getWhatsAppUrl(
                        `Hi NRS Design & Construction, I viewed "${selectedProject.title}" (${selectedProject.area}, ${selectedProject.location}) and want to discuss a similar project.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-accent hover:bg-accent-light text-primary font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-full inline-flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-95 shadow-lg shadow-accent/25"
                    >
                      <span>Discuss Similar Project</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProject(null);
                        setTimeout(() => smoothScrollToId('contact', 800), 180);
                      }}
                      className="w-full bg-transparent hover:bg-surface/10 border border-surface/25 hover:border-accent text-surface font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      <span>Book a Site Visit</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
