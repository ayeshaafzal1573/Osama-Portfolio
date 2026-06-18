"use client";

import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { type Project } from "@/lib/config";

interface ProjectGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

export function ProjectGalleryModal({ isOpen, onClose, project }: ProjectGalleryModalProps) {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Define images early
  const images = project ? [project.thumbnail, ...(project.gallery || [])].filter(Boolean) : [];

  // Define handlers before they're used in useEffect
  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (isOpen && project) {
      setMounted(true);
      setCurrentIndex(0);
      // Small delay for smooth entrance
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      document.body.style.overflow = "hidden";
    } else {
      setVisible(false);
      document.body.style.overflow = "auto";
      const timer = setTimeout(() => setMounted(false), 300);
      return () => clearTimeout(timer);
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen, project]);

  // Handle keyboard navigation - now images is defined
  useEffect(() => {
    if (!isOpen || images.length === 0) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, images.length, onClose]);

  if (!mounted || !project) return null;

  return ReactDOM.createPortal(
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 transition-all duration-300 ${
        visible ? "bg-black/80 backdrop-blur-sm" : "bg-black/0 backdrop-blur-0"
      }`}
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-7xl overflow-hidden rounded-2xl bg-[color:var(--surface)] shadow-2xl transition-all duration-500 flex flex-col lg:flex-row max-h-[95vh] lg:max-h-[90vh] ${
          visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating Close Button - Always on top */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-black/20 dark:bg-white/20 backdrop-blur-md transition-all hover:bg-black/30 dark:hover:bg-white/30 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-primary)]"
          aria-label="Close modal"
        >
          <X className="h-5 w-5 text-white" />
        </button>

        {/* Left Side: Image Slider */}
        <div className="relative w-full lg:w-[60%] bg-black/5 dark:bg-white/5 flex flex-col items-center justify-center min-h-[300px] lg:min-h-[500px] shrink-0">
          {images.length > 0 ? (
            <>
              <div className="relative w-full h-[50vh] lg:h-[75vh] flex items-center justify-center p-4 lg:p-8">
                <img
                  src={images[currentIndex]}
                  alt={`${project.title} - Image ${currentIndex + 1}`}
                  className="w-full h-full object-contain rounded-lg"
                  loading="lazy"
                />
              </div>

              {/* Navigation Arrows - Only show if more than 1 image */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrev}
                    className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-[color:var(--accent-primary)] hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-primary)]"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="h-5 w-5 lg:h-6 lg:w-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md transition-all hover:bg-[color:var(--accent-primary)] hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-primary)]"
                    aria-label="Next image"
                  >
                    <ChevronRight className="h-5 w-5 lg:h-6 lg:w-6" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-1.5 text-xs font-bold text-white backdrop-blur-md">
                    {currentIndex + 1} / {images.length}
                  </div>
                </>
              )}
            </>
          ) : (
            <div className="text-[color:var(--text-secondary)] font-semibold p-8">
              No images available
            </div>
          )}
        </div>

        {/* Right Side: Details */}
        <div className="w-full lg:w-[40%] border-t lg:border-t-0 lg:border-l border-[color:var(--card-border)] bg-[color:var(--surface-strong)] flex flex-col h-auto max-h-[50vh] lg:max-h-[90vh] overflow-hidden">
          <div className="p-6 lg:p-8 flex flex-col h-full overflow-y-auto">
            {/* Title and Category */}
            <div className="mb-6 pr-8 lg:pr-0">
              <h2 className="font-sora text-2xl lg:text-3xl font-extrabold text-[color:var(--text-primary)] leading-tight mb-3">
                {project.title}
              </h2>
              {project.category && (
                <span className="inline-block px-3 py-1 rounded-full bg-[color:var(--accent-soft)] text-[color:var(--accent-primary)] text-xs font-bold uppercase tracking-wider">
                  {project.category}
                </span>
              )}
            </div>

            {/* Video Button */}
            {project.videoUrl && (
              <div className="mb-6">
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[color:var(--accent-primary)]"
                  style={{ background: "linear-gradient(115deg, var(--accent-primary), var(--secondary-color))" }}
                >
                  <Play className="h-4 w-4 lg:h-5 lg:w-5 fill-current" />
                  Watch Video
                </a>
              </div>
            )}

            {/* Description */}
            <div className="flex-1 min-h-0">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[color:var(--text-secondary)] mb-3">
                About The Project
              </h3>
              <p className="text-sm lg:text-base leading-relaxed text-[color:var(--text-primary)] opacity-90 whitespace-pre-wrap overflow-y-auto max-h-[200px] lg:max-h-[300px] pr-2 scrollbar-thin scrollbar-thumb-[color:var(--accent-primary)] scrollbar-track-transparent">
                {project.description}
              </p>
            </div>
            
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="mt-6 pt-6 border-t border-[color:var(--card-border)] shrink-0">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--text-secondary)] mb-3">
                  Gallery
                </h4>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-[color:var(--accent-primary)] scrollbar-track-transparent">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`relative h-14 w-14 lg:h-16 lg:w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                        currentIndex === idx
                          ? "border-[color:var(--accent-primary)] opacity-100 shadow-md scale-105"
                          : "border-transparent opacity-50 hover:opacity-100 hover:scale-105"
                      }`}
                      aria-label={`Go to image ${idx + 1}`}
                    >
                      <img 
                        src={img} 
                        alt={`${project.title} thumbnail ${idx + 1}`} 
                        className="h-full w-full object-cover" 
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}