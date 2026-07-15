import { useEffect, useMemo, useRef, useState } from "react";
import { useImageStore } from "../store/imageStore";
import NavigationControls from "./NavigationControls";

const getBestMainSize = () => {
  const displayWidth = window.innerWidth * window.devicePixelRatio;
  if (displayWidth >= 1600) return "xl";
  if (displayWidth >= 900) return "large";
  if (displayWidth >= 520) return "medium";
  return "small";
};

const preloadImage = (src) => {
  if (!src) return;
  const image = new Image();
  image.decoding = "async";
  image.src = src;
};

export default function ImageGallery() {
  const images = useImageStore((state) => state.images);
  const currentIndex = useImageStore((state) => state.currentIndex);
  const currentImage = images[currentIndex];

  const loadedSrcRef = useRef(new Set());
  const [isMainLoaded, setIsMainLoaded] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const mainSize = useMemo(() => getBestMainSize(), []);
  const mainSrc = currentImage?.sizes?.[mainSize];

  useEffect(() => {
    if (!mainSrc) return;
    setIsMainLoaded(loadedSrcRef.current.has(mainSrc));
    setIsZoomed(false);
    setZoomOrigin("50% 50%");
    preloadImage(images[currentIndex - 1]?.sizes?.[mainSize]);
    preloadImage(images[currentIndex + 1]?.sizes?.[mainSize]);
  }, [currentIndex, images, mainSize, mainSrc]);

  if (!currentImage) {
    return <div className="loading-stage">Loading gallery…</div>;
  }

  const handleImageClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
    setIsZoomed((prev) => !prev);
  };

  const handleMouseMove = (event) => {
    if (!isZoomed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="viewer-column">
      <figure
        className={`image-stage ${isZoomed ? "is-zoomed" : ""}`}
        style={{ "--fallback-color": currentImage.color }}
        onClick={handleImageClick}
        onMouseMove={handleMouseMove}
      >
        {!isMainLoaded && <div className="image-loader">Loading image…</div>}

        <img
          src={mainSrc}
          alt={currentImage.alt}
          onLoad={() => {
            loadedSrcRef.current.add(mainSrc);
            setIsMainLoaded(true);
          }}
          style={{ transformOrigin: zoomOrigin }}
        />

        <button type="button" className="zoom-target" aria-label="Toggle zoom">
          <span>{isZoomed ? "Click to reset" : "Click to zoom"}</span>
        </button>
      </figure>
    </div>
  );
}
