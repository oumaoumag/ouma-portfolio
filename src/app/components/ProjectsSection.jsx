"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const CATEGORIES = ["All", "Technology", "Film", "Photography", "Art Direction", "Community"];

const DISPLAY_ICONS = { slideshow: "▶", grid: "⊞", filmstrip: "⊟", video: "🎬", single: "📷" };

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [videoProject, setVideoProject] = useState(null);

  const isMediaProject = (p) => ["Photography", "Film", "Art Direction"].includes(p.category);
  const isAlbum = (p) => isMediaProject(p) && p.mediaType !== "video" && p.coverImage?.length > 0;
  const isVideo = (p) => p.mediaType === "video" || p.category === "Film";

  useEffect(() => {
    fetch("/api/cms/content/projects")
      .then((r) => r.json())
      .then((data) => setProjects(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selectedAlbum) return;
    const handleKey = (e) => {
      if (e.key === "ArrowRight") setCurrentImageIndex((p) => (p < selectedAlbum.coverImage.length - 1 ? p + 1 : 0));
      if (e.key === "ArrowLeft") setCurrentImageIndex((p) => (p > 0 ? p - 1 : selectedAlbum.coverImage.length - 1));
      if (e.key === "Escape") setSelectedAlbum(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedAlbum, currentImageIndex]);

  const filtered = activeCategory === "All"
    ? projects.filter((p) => p.published)
    : projects.filter((p) => p.published && p.category === activeCategory);

  const openAlbum = (project) => {
    if (!project.coverImage?.length) return;
    setSelectedAlbum(project);
    setCurrentImageIndex(0);
  };

  const openVideo = (project) => setVideoProject(project);

  return (
    <section id="projects" className="relative">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-3xl font-display font-bold gradient-text mt-4 mb-6"
      >
        My Work
      </motion.h2>

      {/* Category Filter Bar */}
      <div className="overflow-x-auto mb-6 border-b border-border">
        <div className="flex gap-0 min-w-max">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-3 text-sm font-body transition-all duration-300 border-b-2 whitespace-nowrap ${
                activeCategory === cat
                  ? "text-bone border-gold bg-gold/10"
                  : "text-muted border-transparent hover:text-bone"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-10">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-gold border-r-transparent" />
          <p className="mt-2 text-bone">Loading...</p>
        </div>
      )}

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((project) => {
            const cover = Array.isArray(project.coverImage) ? project.coverImage[0] : project.coverImage;
            const album = isAlbum(project);
            const video = isVideo(project);
            const displayIcon = DISPLAY_ICONS[project.mediaType] || (album ? DISPLAY_ICONS.slideshow : null);

            return (
              <motion.div
                key={project.id}
                whileHover={{ scale: 1.02 }}
                className="bg-card border border-border rounded-xl overflow-hidden cursor-pointer"
                onClick={() => {
                  if (video && project.videoUrl) openVideo(project);
                  else if (album) openAlbum(project);
                }}
              >
                {project.category === "Technology" && project.slug ? (
                  <Link href={`/work/${project.slug}`} className="absolute inset-0 z-10" aria-label={project.title} />
                ) : null}
                {/* Thumbnail */}
                {video && !cover ? (
                  <div className="h-44 bg-surface flex items-center justify-center">
                    <span className="text-5xl">🎬</span>
                  </div>
                ) : cover ? (
                  <div className="h-44 relative bg-surface">
                    <Image src={cover} alt={project.title} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    {/* Badge */}
                    {(album || video) && (
                      <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full font-mono flex items-center gap-1">
                        <span>{displayIcon}</span>
                        {album && <span>{project.coverImage.length}</span>}
                        {video && <span>Play</span>}
                      </div>
                    )}
                    {/* Display mode pill */}
                    {album && project.displayMode && (
                      <div className="absolute bottom-2 left-2 bg-black/60 text-teal text-[10px] px-2 py-0.5 rounded font-mono uppercase">
                        {project.displayMode}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="h-44 bg-surface flex items-center justify-center">
                    <span className="text-muted text-xs font-mono">{project.category}</span>
                  </div>
                )}

                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono text-teal">{project.category}</span>
                    <span className="text-xs font-mono text-muted">{project.year}</span>
                  </div>
                  <h3 className="text-base font-bold text-bone mb-1">{project.title}</h3>
                  {project.role && <p className="text-xs text-gold mb-2">{project.role}</p>}
                  <p className="text-sm text-muted mb-3 line-clamp-2">{project.description}</p>
                  {project.tags?.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 text-[10px] font-mono bg-surface border border-border text-muted rounded-full">{tag}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-3 items-center justify-between">
                    <div className="flex gap-3">
                      {project.githubUrl && (
                        <Link href={project.githubUrl} target="_blank" onClick={(e) => e.stopPropagation()} className="text-xs text-gold hover:text-goldHi relative z-20">GitHub ↗</Link>
                      )}
                      {project.liveUrl && (
                        <Link href={project.liveUrl} target="_blank" onClick={(e) => e.stopPropagation()} className="text-xs text-gold hover:text-goldHi relative z-20">Live ↗</Link>
                      )}
                    </div>
                    {project.category === "Technology" && project.slug && (
                      <span className="text-xs text-teal font-mono">Case Study →</span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {!loading && filtered.length === 0 && (
            <div className="col-span-full text-center py-16 text-muted font-mono text-sm">
              No projects in this category yet.
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-black/80 backdrop-blur-sm">
              <div>
                <h3 className="text-lg font-semibold text-white">{selectedAlbum.title}</h3>
                <p className="text-sm text-gray-400">
                  {currentImageIndex + 1} / {selectedAlbum.coverImage.length}
                </p>
              </div>
              <button onClick={() => setSelectedAlbum(null)} className="text-white hover:text-gold p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Main Image */}
            <div className="flex-1 relative flex items-center justify-center">
              <Image
                src={selectedAlbum.coverImage[currentImageIndex]}
                alt={`${selectedAlbum.title} ${currentImageIndex + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
              />
              {selectedAlbum.coverImage.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((p) => (p > 0 ? p - 1 : selectedAlbum.coverImage.length - 1))}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-3"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((p) => (p < selectedAlbum.coverImage.length - 1 ? p + 1 : 0))}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-3"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {selectedAlbum.coverImage.length > 1 && (
              <div className="bg-black/80 p-4">
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {selectedAlbum.coverImage.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded cursor-pointer border-2 transition-all ${
                        idx === currentImageIndex ? "border-gold scale-105" : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt={`Thumb ${idx + 1}`} fill className="object-cover rounded" sizes="80px" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      {/* Video Modal */}
      <AnimatePresence>
        {videoProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4"
            onClick={() => setVideoProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-white">{videoProject.title}</h3>
                  <p className="text-sm text-gray-400">{videoProject.role}</p>
                </div>
                <button onClick={() => setVideoProject(null)} className="text-white hover:text-gold p-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <div className="relative w-full rounded-xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <iframe
                  src={videoProject.videoUrl}
                  className="w-full h-full"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
