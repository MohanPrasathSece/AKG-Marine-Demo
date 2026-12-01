import type { GalleryFilterCategory } from "@/data/gallery";
import type { ReactElement } from "react";

import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { InquiryCtaBanner } from "@/components/InquiryCtaBanner";
import { RevealBlock } from "@/components/MotionPrimitives";
import { PageHero } from "@/components/PageHero";
import { AKG_ASSETS } from "@/data/assets";
import { GALLERY_FILTER_CATEGORIES, GALLERY_PHOTOS } from "@/data/gallery";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Equipment Gallery | Marine Machinery Showcase — AKG Marine" },
      {
        name: "description",
        content:
          "Browse photographs of actual marine engines, crankshafts, oil purifiers, plate heat exchangers, turbochargers, governors, and hydraulic pumps at AKG Marine.",
      },
    ],
  }),
  component: GalleryPage,
});

const LIGHTBOX_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function GalleryPage(): ReactElement {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilterCategory>("All");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const filteredPhotos =
    selectedCategory === "All"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const handleCloseLightbox = useCallback((): void => {
    setActivePhotoIndex(null);
  }, []);

  const handlePreviousPhoto = useCallback((): void => {
    setActivePhotoIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) {
        return null;
      }
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const handleNextPhoto = useCallback((): void => {
    setActivePhotoIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) {
        return null;
      }
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (activePhotoIndex === null) {
      return (): void => { };
    }
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        handleCloseLightbox();
      } else if (event.key === "ArrowLeft") {
        handlePreviousPhoto();
      } else if (event.key === "ArrowRight") {
        handleNextPhoto();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return (): void => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activePhotoIndex, handleCloseLightbox, handleNextPhoto, handlePreviousPhoto]);

  const activePhoto =
    activePhotoIndex === null ? null : (filteredPhotos[activePhotoIndex] ?? null);

  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Machinery & Yard Archive"
        title="Marine Equipment Gallery"
        subtitle="Authentic photography of main engines, engine spares, oil purifiers, heat exchangers, governors, turbochargers, and yard stock."
        imageUrl={AKG_ASSETS.shipyardOperations.url}
        imageAlt={AKG_ASSETS.shipyardOperations.alt}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <RevealBlock className="flex flex-wrap items-center gap-2.5 border-b border-slate-200 pb-6">
            {GALLERY_FILTER_CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setActivePhotoIndex(null);
                  }}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors",
                    isSelected
                      ? "bg-ocean text-white shadow-xs"
                      : "bg-ice text-navy hover:bg-ocean/10 hover:text-ocean",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </RevealBlock>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo, index) => {
              const isMosaic = photo.category === "Yard & Operations";
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.5, ease: LIGHTBOX_EASE, delay: (index % 3) * 0.05 }}
                  onClick={() => {
                    setActivePhotoIndex(index);
                  }}
                  className={cn(
                    "group relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-ice text-left transition-all duration-300 hover:border-ocean/60 hover:shadow-lg",
                    photo.spanClass === "wide" && selectedCategory === "All"
                      ? "sm:col-span-2 lg:col-span-1"
                      : "",
                  )}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={photo.asset.url}
                      alt={photo.asset.alt}
                      loading="lazy"
                      className={cn(
                        "h-full w-full transition-transform duration-500 ease-out group-hover:scale-105",
                        isMosaic ? "object-cover object-center" : "object-contain p-4",
                      )}
                    />
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy/0 transition-colors duration-300 group-hover:bg-navy/15">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3.5 py-2 text-xs font-semibold tracking-wider text-navy uppercase opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5 text-ocean" />
                        <span>Expand</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/80 bg-white px-5 py-4">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.12em] text-ocean uppercase">
                        {photo.category}
                      </p>
                      <h2 className="mt-1 font-display text-base font-bold text-navy">
                        {photo.title}
                      </h2>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto === null ? null : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 backdrop-blur-xs sm:p-8"
            onClick={handleCloseLightbox}
          >
            <button
              type="button"
              onClick={handleCloseLightbox}
              aria-label="Close gallery lightbox"
              className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors hover:bg-ocean"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredPhotos.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handlePreviousPhoto();
                  }}
                  aria-label="Previous equipment photograph"
                  className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors hover:bg-ocean sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    handleNextPhoto();
                  }}
                  aria-label="Next equipment photograph"
                  className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white transition-colors hover:bg-ocean sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            ) : null}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: LIGHTBOX_EASE }}
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl"
            >
              <div className="flex max-h-[72vh] items-center justify-center bg-ice p-4 sm:p-8">
                <img
                  src={activePhoto.asset.url}
                  alt={activePhoto.asset.alt}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-2 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-ocean uppercase">
                    {activePhoto.category}
                  </p>
                  <p className="font-display text-lg font-bold text-navy">{activePhoto.title}</p>
                </div>
                {activePhotoIndex === null ? null : (
                  <p className="text-sm font-medium text-slate-500">
                    {activePhotoIndex + 1} / {filteredPhotos.length}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <InquiryCtaBanner />
    </div>
  );
}
