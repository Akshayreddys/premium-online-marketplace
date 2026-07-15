import { useEffect, useMemo, useState } from "react";
import { useImageStore } from "../store/imageStore";
import { ChevronLeftCircleIcon, ChevronRightCircleIcon } from "lucide-react";

const THUMB_WINDOW = 8;

const preloadGalleryImage = (image) => {
  ["small", "medium", "large", "zoom"].forEach((size) => {
    const preloaded = new Image();
    preloaded.decoding = "async";
    preloaded.src = image.sizes[size];
  });
};

export default function ThumbnailGrid() {
  const { images, currentIndex, setCurrentIndex } = useImageStore();
  const [startIndex, setStartIndex] = useState(0);

  const visibleImages = useMemo(() => {
    const safeStart = Math.min(
      startIndex,
      Math.max(0, images.length - THUMB_WINDOW),
    );
    return images
      .slice(safeStart, safeStart + THUMB_WINDOW)
      .map((image, offset) => ({
        image,
        index: safeStart + offset,
      }));
  }, [images, startIndex]);

  useEffect(() => {
    const preloadStart = Math.max(0, startIndex - THUMB_WINDOW);
    const preloadEnd = Math.min(images.length, startIndex + THUMB_WINDOW * 3);

    for (let index = preloadStart; index < preloadEnd; index += 1) {
      const image = new Image();
      image.decoding = "async";
      image.src = images[index].sizes.thumbnail;
    }
  }, [images, startIndex]);

  const moveWindow = (direction) => {
    setStartIndex((current) =>
      Math.max(
        0,
        Math.min(
          current + direction * THUMB_WINDOW,
          Math.max(0, images.length - THUMB_WINDOW),
        ),
      ),
    );
  };

  const selectImage = (index) => {
    setCurrentIndex(index);
    if (index < startIndex) setStartIndex(index);
    if (index >= startIndex + THUMB_WINDOW)
      setStartIndex(index - THUMB_WINDOW + 1);
  };

  return (
    <aside className="thumbnail-rail" aria-label="Product thumbnails">
      <button
        className="rail-button"
        type="button"
        onClick={() => moveWindow(-1)}
        aria-label="Previous thumbnails"
      >
        <ChevronLeftCircleIcon />
      </button>

      <div
        className="thumbnail-list"
        role="listbox"
        aria-label="Product images"
      >
        {visibleImages.map(({ image, index }) => (
          <button
            className={`thumbnail-button ${index === currentIndex ? "is-active" : ""}`}
            key={image.id}
            type="button"
            role="option"
            aria-selected={index === currentIndex}
            aria-label={`View image ${image.id}: ${image.caption}`}
            onClick={() => selectImage(index)}
            onMouseEnter={() => preloadGalleryImage(image)}
            onFocus={() => preloadGalleryImage(image)}
            style={{ "--fallback-color": image.color }}
          >
            <img
              src={image.sizes.thumbnail}
              alt=""
              loading="eager"
              decoding="async"
            />
            <span>{image.id}</span>
          </button>
        ))}
      </div>

      <button
        className="rail-button"
        type="button"
        onClick={() => moveWindow(1)}
        aria-label="Next thumbnails"
      >
        <ChevronRightCircleIcon />
      </button>
    </aside>
  );
}
