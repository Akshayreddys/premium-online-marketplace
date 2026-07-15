// src/components/ZoomViewer.jsx
import { useImageStore } from "../store/imageStore";

export default function ZoomViewer() {
  const { images, currentIndex, isZoomOpen, closeZoom } = useImageStore();
  const currentImage = images[currentIndex];

  if (!isZoomOpen || !currentImage) return null;

  return (
    <div className="zoom-overlay" role="dialog" aria-modal="true" aria-label="Zoomed product image">
      <button className="zoom-close" type="button" onClick={closeZoom} aria-label="Close zoom">
        ×
      </button>
      <img src={currentImage.sizes.zoom} alt={`${currentImage.alt}, zoom view`} />
    </div>
  );
}
