"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const T = {
  bg: "#0A0D08",
  surface: "#111610",
  card: "#181E13",
  border: "#2A3320",
  gold: "#D4A017",
  goldHi: "#F5C842",
  ember: "#E8521A",
  ember2: "#FF8C42",
  teal: "#0ABFA3",
  green: "#00BD59",
  bone: "#EDE7D9",
  muted: "#8A9E7A",
};

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await fetch("/api/cms/content/projects");
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      const events = Array.isArray(data)
        ? data.filter((p) => p.published && p.category === "Community")
        : [];
      setEvents(events);
    } catch (error) {
      console.error("Failed to fetch events:", error);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  const openEvent = (event) => {
    console.log("Opening event:", event);
    setSelectedEvent(event);
  };

  const closeEvent = () => {
    setSelectedEvent(null);
  };

  if (loading) {
    return (
      <section className="py-8 px-4" id="events">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold gradient-text mb-6 text-center">
            Speaking, Events &amp; Community
          </h2>
          <div className="text-center py-10">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-gold border-r-transparent"></div>
            <p className="mt-2 text-bone">Loading events...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-8 px-4" id="events">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-display font-bold gradient-text mb-6 text-center">
            Speaking, Events &amp; Community
          </h2>
          {events.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-muted">No events yet. Add some in the CMS!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((event, index) => (
                <motion.div
                  key={event.id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-lg bg-card backdrop-blur-sm border border-border hover:border-ember/50 transition-all duration-300 cursor-pointer"
                  style={{ borderTop: "3px solid #E8521A" }}
                  onClick={() => openEvent(event)}
                >
                  <div className="h-40 overflow-hidden relative">
                    {event.coverImage?.[0] ? (
                      <Image
                        src={event.coverImage[0]}
                        alt={event.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface flex items-center justify-center">
                        <span className="text-4xl">🎤</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-mono text-teal mb-1">{event.role}</div>
                    <h3 className="text-lg font-bold text-bone mb-2 line-clamp-1">{event.title}</h3>
                    <p className="text-sm text-muted mb-3 line-clamp-2">{event.topic}</p>
                    <div className="flex flex-wrap gap-3 text-xs text-muted">
                      {event.date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {event.date}
                        </span>
                      )}
                      {event.location && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </span>
                      )}
                    </div>
                    <div className="mt-3 text-xs text-ember/70 flex items-center gap-1">
                      <span>Click to read more →</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeEvent}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card border border-border rounded-2xl">
                {/* Header with Image */}
                {selectedEvent.coverImage?.[0] && (
                  <div className="relative h-64 md:h-80">
                    <Image
                      src={selectedEvent.coverImage[0]}
                      alt={selectedEvent.title}
                      fill
                      className="object-cover"
                      sizes="50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <button
                      onClick={closeEvent}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-black/70 transition-colors flex items-center justify-center"
                      aria-label="Close"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-2 text-teal text-sm font-mono mb-2">
                    {selectedEvent.role}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-bold text-bone mb-4">
                    {selectedEvent.title}
                  </h3>

                  <div className="flex flex-wrap gap-4 text-sm text-muted mb-6">
                    {selectedEvent.date && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {selectedEvent.date}
                      </span>
                    )}
                    {selectedEvent.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {selectedEvent.location}
                      </span>
                    )}
                  </div>

                  {selectedEvent.topic && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gold mb-2">Topic</h4>
                      <p className="text-muted">{selectedEvent.topic}</p>
                    </div>
                  )}

                  {selectedEvent.description && (
                    <div>
                      <h4 className="text-sm font-semibold text-gold mb-2">Details</h4>
                      <div className="prose prose-invert max-w-none text-muted">
                        <p>{selectedEvent.description}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Events;