"use client";

import Image from "next/image";
import { useState } from "react";
import ImageLightbox from "./ImageLightbox";

type Props = {
  imageUrl: string;
  alt: string;
};

export default function ProfileImageSection({ imageUrl, alt }: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <ImageLightbox
        isOpen={lightboxOpen}
        src={lightboxOpen ? imageUrl : null}
        alt={alt}
        onClose={() => setLightboxOpen(false)}
      />
      <div className="w-full md:w-5/12 sticky top-0">
        <div className="relative group">
          <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shadow-primary/20 bg-gray-200 dark:bg-slate-800">
            <Image
              src={imageUrl}
              alt={alt}
              width={600}
              height={800}
              className="w-full h-full object-cover"
              unoptimized
            />
          </div>
          <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center glass-card p-4 rounded-full">
            <div className="flex gap-2">
              <span className="size-2 rounded-full bg-white/50" />
              <span className="size-2 rounded-full bg-white" />
              <span className="size-2 rounded-full bg-white/50" />
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="size-10 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
              aria-label="View full size"
              title="View full size"
            >
              <span className="material-symbols-outlined">fullscreen</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
