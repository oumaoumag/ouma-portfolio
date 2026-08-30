"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";

const elementBorder = { earth: "border-earth", water: "border-water", fire: "border-fire", air: "border-air" };
const elementBg = { earth: "group-hover:bg-earth/10", water: "group-hover:bg-water/10", fire: "group-hover:bg-fire/10", air: "group-hover:bg-air/10" };

const BlogCard = ({ blog }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="group">
    <Link
      href={blog.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`block h-full p-4 rounded-lg border ${elementBorder[blog.element] || "border-teal"} bg-card backdrop-blur-sm hover:bg-surface transition-all duration-280 ease-[cubic-bezier(0.4,0,0.2,1)]`}
    >
      <div className="flex flex-col h-full">
        <div className="mb-2">
          <div className="flex flex-wrap gap-1 mb-2">
            {blog.tags.map((tag, i) => (
              <span key={i} className={`px-1.5 py-0.5 text-xs rounded ${elementBg[blog.element] || "group-hover:bg-teal/10"} text-muted transition-colors duration-280 font-mono`}>
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-lg font-bold font-body mb-1 text-bone group-hover:text-goldHi line-clamp-1 transition-colors duration-220">{blog.title}</h3>
          <p className="text-muted text-sm mb-3 line-clamp-2 font-body">{blog.description}</p>
        </div>
        <div className="mt-auto">
          <div className="flex justify-between items-center text-xs text-muted font-mono">
            <span>{blog.date}</span>
            <span>{blog.readTime}</span>
          </div>
          <div className="mt-2 flex items-center text-muted group-hover:text-teal transition-colors duration-280 text-sm font-body">
            <span className="mr-1">Read Article</span>
            <HiArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-280" />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

const BlogsSection = () => {
  const [articles, setArticles] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch("/api/cms/content/articles")
      .then((r) => r.json())
      .then((data) => setArticles(Array.isArray(data) ? data.filter((a) => a.published) : []))
      .catch(console.error);
  }, []);

  const visible = showAll ? articles : articles.slice(0, 4);

  return (
    <section className="py-8" id="blogs">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-3xl font-display font-bold gradient-text mb-2">My Blog</h2>
            <p className="text-muted text-sm max-w-2xl font-body">
              I write about web development, blockchain technology, and software engineering best practices.
            </p>
          </div>
          <Link
            href="https://dev.to/ouma_ouma"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 group flex items-center text-muted hover:text-gold transition-colors duration-280 text-sm font-body"
          >
            <span className="mr-1">View all posts</span>
            <HiArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-280" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((blog) => <BlogCard key={blog.id} blog={blog} />)}
        </div>

        {!showAll && articles.length > 4 && (
          <div className="mt-6 text-center">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setShowAll(true)}
              className="px-4 py-2 text-sm rounded-lg bg-surface text-bone hover:bg-card transition-colors duration-280 font-body"
            >
              Show More Articles
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogsSection;
