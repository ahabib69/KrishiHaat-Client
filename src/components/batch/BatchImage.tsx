"use client";

import { Sprout } from "lucide-react";
import { useState } from "react";

type BatchImageProps = {
  src: string;
  alt: string;
  // The first image of a page can load straight away; the rest wait until they are near the screen
  isLazy?: boolean;
};

// The photo of a batch. It fills the box it is placed in, so the box decides the size.
// Operators paste an image link from any website, so next/image cannot be used here (it only
// loads from hosts listed in next.config.ts). A link that stopped working shows a placeholder
// instead of the browser's broken image icon.
const BatchImage = ({ src, alt, isLazy = true }: BatchImageProps) => {
  const [isBroken, setIsBroken] = useState(false);

  if (!src || isBroken) {
    return (
      <div role="img" aria-label={alt} className="flex h-full w-full items-center justify-center bg-base-200">
        <Sprout className="h-12 w-12 text-base-content/30" aria-hidden="true" />
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={isLazy ? "lazy" : "eager"}
      onError={() => setIsBroken(true)}
      className="h-full w-full object-cover"
    />
  );
};

export default BatchImage;
