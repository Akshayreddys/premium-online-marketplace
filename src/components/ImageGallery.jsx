// src/components/ImageGallery.jsx
import { useImageStore } from "../store/imageStore";
import { useEffect, useState } from "react";

const PREFETCH_BEHIND = 4;
const PREFETCH_AHEAD = 14;

const getBestMainSize = () => {
  const displayWidth = window.innerWidth * window.devicePixelRatio;
  if (displayWidth >= 1600) return "xl";
  if (displayWidth >= 900) return "large";
  if (displayWidth >= 520) return "medium";
  return "small";
};

const preloadImage = (src) => {
  const image = new Image();
  image.decoding = "async";
  image.src = src;
};

const preloadGalleryImage = (image) => {
  ["small", "medium", "large", "zoom"].forEach((size) =>
    preloadImage(image.sizes[size]),
  );
};

export default function ImageGallery() {
  const { images, currentIndex, setCurrentIndex, openZoom } = useImageStore();
  const [isMainLoaded, setIsMainLoaded] = useState(false);
  const currentImage = images[currentIndex];
  const mainSize = getBestMainSize();
  const mainSrc = currentImage?.sizes[mainSize];

  useEffect(() => {
    if (!currentImage) return;
    setIsMainLoaded(false);

    const nextImage = images[currentIndex + 1];
    const prevImage = images[currentIndex - 1];

    if (nextImage) preloadImage(nextImage.sizes[mainSize]);
    if (prevImage) preloadImage(prevImage.sizes[mainSize]);
  }, [currentIndex, currentImage, images, mainSize]);

  if (!currentImage) {
    return <div className="image-stage loading-stage">Loading product...</div>;
  }

  const mobileThumbs = images.slice(
    Math.max(0, currentIndex - 4),
    Math.min(images.length, currentIndex + 6),
  );

  return (
    <>
      <figure
        className={`image-stage ${isMainLoaded ? "is-loaded" : "is-loading"}`}
        style={{ "--fallback-color": currentImage.color }}
      >
        <img
          src={mainSrc}
          srcSet={`${currentImage.sizes.small} 360w, ${currentImage.sizes.medium} 720w, ${currentImage.sizes.large} 1080w, ${currentImage.sizes.xl} 1440w`}
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 92vw, 58vw"
          alt={currentImage.alt}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          onLoad={() => setIsMainLoaded(true)}
        />

        <button
          className="zoom-target"
          type="button"
          onClick={openZoom}
          aria-label="Open zoom view"
        >
          <span>{currentImage.caption}</span>
        </button>
      </figure>

      <div className="mobile-thumbs" aria-label="Mobile thumbnails">
        {mobileThumbs.map((image) => {
          const index = image.id - 1;
          return (
            <button
              className={`thumbnail-button ${index === currentIndex ? "is-active" : ""}`}
              key={image.id}
              type="button"
              onClick={() => setCurrentIndex(index)}
              onMouseEnter={() => preloadGalleryImage(image)}
              onFocus={() => preloadGalleryImage(image)}
              aria-label={`View image ${image.id}: ${image.caption}`}
              style={{ "--fallback-color": image.color }}
            >
              <img
                src={image.sizes.thumbnail}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span>{image.id}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
