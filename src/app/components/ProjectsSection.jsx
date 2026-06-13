"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import ProjectCard from "./ProjectCard";

const T = {
  teal: "#0ABFA3",
  gold: "#D4A017",
  bone: "#EDE7D9",
  ember: "#E8521A",
  green: "#00BD59",
  goldHi: "#F5C842",
  ember2: "#FF8C42",
  muted: "#8A9E7A",
  surface: "#111610",
  card: "#181E13",
  border: "#2A3320",
};

const TABS = [
  { id: "dev", label: "Dev", icon: "⌨️", accent: T.teal },
  { id: "web3", label: "Web3", icon: "⛓️", accent: T.gold },
  { id: "activist", label: "Activist", icon: "✊", accent: T.ember },
  { id: "founder", label: "Founder", icon: "🚀", accent: T.green },
  { id: "communities", label: "Communities", icon: "🌍", accent: T.green },
  { id: "posters", label: "Posters", icon: "🖼️", accent: T.ember },
  { id: "writer", label: "Writer", icon: "✍️", accent: T.bone },
  { id: "photographer", label: "Photos", icon: "📸", accent: T.goldHi },
];

const ProjectsSection = () => {
  const [activeTab, setActiveTab] = useState("dev");
  const [data, setData] = useState({});
  const [githubProjects, setGithubProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === "dev") {
      fetchGithubProjects();
    } else {
      fetchCMSData(activeTab);
    }
  }, [activeTab]);

  const fetchGithubProjects = async () => {
    if (githubProjects.length > 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/github");
      const projects = await res.json();
      setGithubProjects(projects);
    } catch (error) {
      console.error("Failed to fetch GitHub projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCMSData = async (section) => {
    const sectionMap = {
      web3: "web3-projects",
      activist: "activist-campaigns",
      founder: "founder-ventures",
      writer: "writer-articles",
      photographer: "photographer-albums",
      communities: "communities",
      posters: "posters",
    };
    
    const cmsSection = sectionMap[section];
    if (!cmsSection || data[cmsSection]) return;
    
    setLoading(true);
    try {
      const res = await fetch(`/api/cms/${cmsSection}`);
      const items = await res.json();
      setData(prev => ({ ...prev, [cmsSection]: items }));
    } catch (error) {
      console.error(`Failed to fetch ${section} data:`, error);
      setData(prev => ({ ...prev, [cmsSection]: [] }));
    } finally {
      setLoading(false);
    }
  };

  const getCurrentItems = () => {
    if (activeTab === "dev") {
      return Array.isArray(githubProjects) ? githubProjects : [];
    }
    
    const sectionMap = {
      web3: "web3-projects",
      activist: "activist-campaigns",
      founder: "founder-ventures",
      writer: "writer-articles",
      photographer: "photographer-albums",
      communities: "communities",
      posters: "posters",
    };
    
    const sectionData = data[sectionMap[activeTab]];
    return Array.isArray(sectionData) ? sectionData : [];
  };

  const currentTab = TABS.find(t => t.id === activeTab);
  const items = getCurrentItems();

  return (
    <section id="projects" className="relative">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-3xl font-display font-bold gradient-text mt-4 mb-6"
      >
        My Work
      </motion.h2>

      {/* Tab Bar */}
      <div className="overflow-x-auto mb-6 border-b border-border">
        <div className="flex gap-0 min-w-max">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-body transition-all duration-300 border-b-2 flex items-center gap-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? `text-bone border-gold bg-gold/10`
                  : `text-muted border-transparent hover:text-bone`
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-10">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-gold border-r-transparent"></div>
          <p className="mt-2 text-bone">Loading...</p>
        </div>
      )}

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "dev" && <DevTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "web3" && <Web3Tab items={Array.isArray(items) ? items : []} />}
          {activeTab === "activist" && <GenericTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "founder" && <GenericTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "communities" && <CommunitiesTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "posters" && <PostersTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "writer" && <WriterTab items={Array.isArray(items) ? items : []} />}
          {activeTab === "photographer" && <PhotographerTab items={Array.isArray(items) ? items : []} />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

// Dev Tab (GitHub Projects)
function DevTab({ items = [] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {items.map((project) => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
          imgUrl={project.image}
          gitUrl={project.gitUrl}
          previewUrl={project.previewUrl}
          element={project.element}
        />
      ))}
    </div>
  );
}

// Web3 Tab
function Web3Tab({ items = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {items.map((project) => {
        const coverImage = Array.isArray(project.coverImage) ? project.coverImage[0] : project.coverImage;
        
        return (
          <motion.div
            key={project.id}
            whileHover={{ scale: 1.02 }}
            className="bg-card border border-border rounded-xl overflow-hidden"
          >
            {coverImage && (
              <div className="h-48 relative bg-surface">
                <Image src={coverImage} alt={project.title} fill className="object-contain" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            )}
            <div className="p-4">
              <div className="text-xs font-mono text-muted mb-1">
                {project.chain} • {project.year}
              </div>
              <h3 className="text-lg font-bold text-bone mb-2">{project.title}</h3>
              <p className="text-sm text-muted mb-3">{project.description}</p>
              <div className="flex gap-2 flex-wrap">
                {project.githubUrl && (
                  <Link href={project.githubUrl} target="_blank" className="text-xs text-gold hover:text-goldHi">
                    GitHub ↗
                  </Link>
                )}
                {project.liveUrl && (
                  <Link href={project.liveUrl} target="_blank" className="text-xs text-gold hover:text-goldHi">
                    Live ↗
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// Generic Tab (for Activist, Founder, Builder)
function GenericTab({ items = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => {
        const coverImage = Array.isArray(item.coverImage) ? item.coverImage[0] : item.coverImage;
        
        return (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02 }}
            className="bg-card border border-border rounded-xl overflow-hidden"
          >
            {coverImage && (
              <div className="h-40 relative bg-surface">
                <Image src={coverImage} alt={item.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
              </div>
            )}
            <div className="p-4">
              <h3 className="text-base font-bold text-bone mb-2">{item.title}</h3>
              <p className="text-sm text-muted mb-3 line-clamp-2">{item.description}</p>
              {item.year && (
                <div className="text-xs text-muted mb-2">{item.year}</div>
              )}
              {item.url && (
                <Link href={item.url} target="_blank" className="text-xs text-gold hover:text-goldHi">
                  Learn More ↗
                </Link>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// Writer Tab
function WriterTab({ items = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((article) => (
        <motion.a
          key={article.id}
          href={article.platformUrl}
          target="_blank"
          whileHover={{ scale: 1.02 }}
          className="block bg-card border border-border rounded-xl overflow-hidden hover:border-gold/50 transition-colors"
        >
          {article.coverImage && (
            <div className="h-32 relative">
              <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
            </div>
          )}
          <div className="p-3">
            <div className="text-xs font-mono text-muted mb-1">
              {article.platform} • {article.readTime}
            </div>
            <h4 className="text-sm font-bold text-bone mb-1 line-clamp-2">{article.title}</h4>
            <p className="text-xs text-muted line-clamp-2">{article.excerpt}</p>
          </div>
        </motion.a>
      ))}
    </div>
  );
}

// Communities Tab
function CommunitiesTab({ items = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((community) => {
        const coverImage = Array.isArray(community.coverImage) ? community.coverImage[0] : community.coverImage;
        
        return (
          <motion.div
            key={community.id}
            whileHover={{ scale: 1.02 }}
            className="bg-card border border-border rounded-xl overflow-hidden"
          >
            {coverImage && (
              <div className="h-32 relative bg-surface">
                <Image src={coverImage} alt={community.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
              </div>
            )}
            <div className="p-4">
              <h3 className="text-base font-bold text-bone mb-2">{community.title}</h3>
              <p className="text-sm text-muted mb-3">{community.description}</p>
              {community.role && (
                <div className="text-xs text-teal mb-2">{community.role}</div>
              )}
              {community.websiteUrl && (
                <Link href={community.websiteUrl} target="_blank" className="text-xs text-gold hover:text-goldHi">
                  Visit ↗
                </Link>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// Posters Tab
function PostersTab({ items = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((poster) => {
        const coverImage = Array.isArray(poster.coverImage) ? poster.coverImage[0] : poster.coverImage;
        
        return (
          <motion.div
            key={poster.id}
            whileHover={{ scale: 1.02 }}
            className="bg-card border border-border rounded-xl overflow-hidden"
          >
          {coverImage && (
              <div className="h-40 relative bg-surface">
                <Image src={coverImage} alt={poster.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
              </div>
            )}
            <div className="p-4">
              <h3 className="text-base font-bold text-bone mb-1">{poster.title}</h3>
              {poster.role && (
                <div className="text-xs text-teal mb-2">{poster.role}</div>
              )}
              <p className="text-sm text-muted mb-3 line-clamp-2">{poster.description}</p>
              <div className="flex gap-3 text-xs text-muted">
                {poster.date && <span>📅 {poster.date}</span>}
                {poster.location && <span>📍 {poster.location}</span>}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// Photographer Tab
function PhotographerTab({ items = [] }) {
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openAlbum = (album) => {
    setSelectedAlbum(album);
    setCurrentImageIndex(0);
  };

  const closeAlbum = () => {
    setSelectedAlbum(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (selectedAlbum && Array.isArray(selectedAlbum.coverImage)) {
      setCurrentImageIndex((prev) => 
        prev < selectedAlbum.coverImage.length - 1 ? prev + 1 : 0
      );
    }
  };

  const prevImage = () => {
    if (selectedAlbum && Array.isArray(selectedAlbum.coverImage)) {
      setCurrentImageIndex((prev) => 
        prev > 0 ? prev - 1 : selectedAlbum.coverImage.length - 1
      );
    }
  };

  const nextAlbum = () => {
    const currentIndex = items.findIndex(a => a.id === selectedAlbum.id);
    if (currentIndex < items.length - 1) {
      setSelectedAlbum(items[currentIndex + 1]);
      setCurrentImageIndex(0);
    }
  };

  const prevAlbum = () => {
    const currentIndex = items.findIndex(a => a.id === selectedAlbum.id);
    if (currentIndex > 0) {
      setSelectedAlbum(items[currentIndex - 1]);
      setCurrentImageIndex(0);
    }
  };

  useEffect(() => {
    if (!selectedAlbum) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeAlbum();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedAlbum, currentImageIndex]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((album) => {
          const coverImage = Array.isArray(album.coverImage) ? album.coverImage[0] : album.coverImage;
          const photoCount = Array.isArray(album.coverImage) ? album.coverImage.length : 1;
          
          return (
            <motion.div
              key={album.id}
              whileHover={{ scale: 1.03 }}
              className="cursor-pointer"
              onClick={() => openAlbum(album)}
            >
              <div className="aspect-square relative rounded-lg overflow-hidden bg-surface">
                {coverImage && (
                  <Image src={coverImage} alt={album.title} fill className="object-cover" sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw" />
                )}
                <div className="absolute top-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-full font-mono">
                  {photoCount}
                </div>
              </div>
              <div className="mt-2">
                <h4 className="text-sm font-semibold text-bone line-clamp-1">{album.title}</h4>
                <p className="text-xs text-muted">{album.year || 'Album'}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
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
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white">{selectedAlbum.title}</h3>
                <p className="text-sm text-gray-400">
                  {currentImageIndex + 1} / {Array.isArray(selectedAlbum.coverImage) ? selectedAlbum.coverImage.length : 1}
                </p>
              </div>
              <button
                onClick={closeAlbum}
                className="text-white hover:text-gold transition-colors p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Main Image Display */}
            <div className="flex-1 relative flex items-center justify-center">
              {Array.isArray(selectedAlbum.coverImage) ? (
                <Image
                  src={selectedAlbum.coverImage[currentImageIndex]}
                  alt={`${selectedAlbum.title} - ${currentImageIndex + 1}`}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              ) : (
                selectedAlbum.coverImage && (
                  <Image
                    src={selectedAlbum.coverImage}
                    alt={selectedAlbum.title}
                    fill
                    className="object-contain"
                    sizes="100vw"
                  />
                )
              )}

              {/* Navigation Arrows */}
              {Array.isArray(selectedAlbum.coverImage) && selectedAlbum.coverImage.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-3 transition-all backdrop-blur-sm"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-3 transition-all backdrop-blur-sm"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    </button>
                </>
              )}
            </div>

            {/* Bottom Thumbnail Strip */}
            {Array.isArray(selectedAlbum.coverImage) && selectedAlbum.coverImage.length > 1 && (
              <div className="bg-black/80 backdrop-blur-sm p-4">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                  {selectedAlbum.coverImage.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-20 h-20 flex-shrink-0 rounded cursor-pointer border-2 transition-all ${
                        idx === currentImageIndex 
                          ? "border-gold scale-105" 
                          : "border-transparent opacity-50 hover:opacity-100"
                      }`}
                    >
                      <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover rounded" sizes="80px" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Album Navigation */}
            <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 flex justify-between pointer-events-none">
              {items.findIndex(a => a.id === selectedAlbum.id) > 0 && (
                <button
                  onClick={prevAlbum}
                  className="ml-4 bg-black/40 hover:bg-black/60 text-white rounded-full p-4 transition-all backdrop-blur-sm pointer-events-auto"
                  title="Previous Album"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                </button>
              )}
              {items.findIndex(a => a.id === selectedAlbum.id) < items.length - 1 && (
                <button
                  onClick={nextAlbum}
                  className="mr-4 bg-black/40 hover:bg-black/60 text-white rounded-full p-4 transition-all backdrop-blur-sm pointer-events-auto ml-auto"
                  title="Next Album"
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default ProjectsSection;
