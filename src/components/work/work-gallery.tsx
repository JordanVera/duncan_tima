"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GalleryPiece, WorkService } from "@/content/types";
import { brandingFilters, type BrandingFilterId } from "@/content/work-galleries";
import { cn } from "@/lib/cn";

export function WorkGallery({ service }: { service: WorkService }) {
  const [filter, setFilter] = useState<BrandingFilterId>("all");
  const [activeId, setActiveId] = useState<string | null>(null);

  const pieces = useMemo(() => {
    if (service.layout !== "masonry" || filter === "all") return service.pieces;
    return service.pieces.filter((piece) => piece.filter === filter);
  }, [filter, service.layout, service.pieces]);

  const activeIndex = pieces.findIndex((piece) => piece.id === activeId);
  const active = activeIndex >= 0 ? pieces[activeIndex] : null;

  const close = useCallback(() => setActiveId(null), []);
  const show = useCallback(
    (delta: number) => {
      if (pieces.length === 0) return;
      const next = (activeIndex + delta + pieces.length) % pieces.length;
      setActiveId(pieces[next]?.id ?? null);
    },
    [activeIndex, pieces],
  );

  return (
    <div className="mt-12">
      {service.layout === "masonry" && (
        <div role="radiogroup" aria-label="Filter by type" className="mb-8 flex flex-wrap gap-2">
          {brandingFilters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  setFilter(item.id);
                  setActiveId(null);
                }}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition-colors",
                  selected
                    ? "border-accent bg-surface-3 text-fg"
                    : "border-line text-fg-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {service.layout === "ux" && <UxLayout pieces={pieces} onOpen={setActiveId} />}
      {service.layout === "masonry" && <MasonryLayout pieces={pieces} onOpen={setActiveId} />}
      {service.layout === "sequence" && <SequenceLayout pieces={pieces} onOpen={setActiveId} />}

      {active && (
        <GalleryLightbox
          piece={active}
          onClose={close}
          onPrev={() => show(-1)}
          onNext={() => show(1)}
        />
      )}
    </div>
  );
}

function UxLayout({
  pieces,
  onOpen,
}: {
  pieces: GalleryPiece[];
  onOpen: (id: string) => void;
}) {
  const [lead, a, b, c, tail] = pieces;
  return (
    <div className="flex flex-col gap-8">
      {lead && <GalleryTile piece={lead} onOpen={onOpen} sizes="(min-width: 1408px) 1344px, 94vw" priority />}
      <div className="grid gap-6 md:grid-cols-3">
        {[a, b, c].map(
          (piece) =>
            piece && (
              <GalleryTile
                key={piece.id}
                piece={piece}
                onOpen={onOpen}
                sizes="(min-width: 768px) 30vw, 94vw"
              />
            ),
        )}
      </div>
      {tail && <GalleryTile piece={tail} onOpen={onOpen} sizes="(min-width: 1408px) 1344px, 94vw" />}
    </div>
  );
}

function SequenceLayout({
  pieces,
  onOpen,
}: {
  pieces: GalleryPiece[];
  onOpen: (id: string) => void;
}) {
  const [one, two, three, four, five, six] = pieces;
  return (
    <div className="flex flex-col gap-8">
      {one && <GalleryTile piece={one} onOpen={onOpen} sizes="(min-width: 1408px) 1344px, 94vw" priority />}
      <div className="grid gap-6 md:grid-cols-2">
        {two && <GalleryTile piece={two} onOpen={onOpen} sizes="(min-width: 768px) 46vw, 94vw" />}
        {three && <GalleryTile piece={three} onOpen={onOpen} sizes="(min-width: 768px) 46vw, 94vw" />}
      </div>
      {four && <GalleryTile piece={four} onOpen={onOpen} sizes="(min-width: 1408px) 1344px, 94vw" />}
      <div className="grid gap-6 md:grid-cols-2">
        {five && <GalleryTile piece={five} onOpen={onOpen} sizes="(min-width: 768px) 46vw, 94vw" />}
        {six && <GalleryTile piece={six} onOpen={onOpen} sizes="(min-width: 768px) 46vw, 94vw" />}
      </div>
    </div>
  );
}

function MasonryLayout({
  pieces,
  onOpen,
}: {
  pieces: GalleryPiece[];
  onOpen: (id: string) => void;
}) {
  return (
    <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {pieces.map((piece) => (
        <li key={piece.id} className="mb-6 break-inside-avoid">
          <GalleryTile piece={piece} onOpen={onOpen} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 94vw" />
        </li>
      ))}
    </ul>
  );
}

function GalleryTile({
  piece,
  onOpen,
  sizes,
  priority = false,
}: {
  piece: GalleryPiece;
  onOpen: (id: string) => void;
  sizes: string;
  priority?: boolean;
}) {
  const isSvg = piece.image.src.endsWith(".svg");
  return (
    <figure>
      <button
        type="button"
        onClick={() => onOpen(piece.id)}
        className="group block w-full overflow-hidden rounded-[1.75rem] border border-line bg-media text-left"
        aria-label={`${piece.image.alt} ${piece.project} ${piece.label}`}
      >
        <span className="relative block w-full" style={{ aspectRatio: `${piece.image.width} / ${piece.image.height}` }}>
          <Image
            src={piece.image.src}
            alt=""
            fill
            sizes={sizes}
            preload={priority}
            quality={85}
            unoptimized={isSvg}
            className={cn(
              "transition-transform duration-700 ease-out-expo group-hover:scale-[1.02]",
              piece.image.fit === "cover" ? "object-cover" : "object-contain",
            )}
          />
        </span>
      </button>
      <figcaption className="mt-3">
        <span className="block text-sm font-medium text-fg">{piece.project}</span>
        <span className="mt-0.5 block text-sm text-fg-muted">{piece.label}</span>
      </figcaption>
    </figure>
  );
}

function GalleryLightbox({
  piece,
  onClose,
  onPrev,
  onNext,
}: {
  piece: GalleryPiece;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const isSvg = piece.image.src.endsWith(".svg");

  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose, onNext, onPrev]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-8">
      <button type="button" aria-label="Close gallery" className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex w-full max-w-5xl flex-col"
      >
        <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-media">
          <div className="relative mx-auto max-h-[70vh] w-full" style={{ aspectRatio: `${piece.image.width} / ${piece.image.height}` }}>
            <Image
              src={piece.image.src}
              alt={piece.image.alt}
              fill
              sizes="90vw"
              quality={85}
              unoptimized={isSvg}
              className="object-contain"
            />
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p id={titleId} className="text-lg font-medium text-fg">
              {piece.project}
            </p>
            <p className="text-sm text-fg-muted">{piece.label}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {piece.caseStudySlug && (
              <Link
                href={`/projects/${piece.caseStudySlug}`}
                className="inline-flex h-11 items-center rounded-full border border-[var(--btn)] bg-[var(--btn)] px-5 text-sm font-medium text-[var(--btn-fg)]"
              >
                Case study
              </Link>
            )}
            <button type="button" onClick={onPrev} className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm">
              Previous
            </button>
            <button type="button" onClick={onNext} className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm">
              Next
            </button>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-11 items-center rounded-full border border-line px-5 text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
