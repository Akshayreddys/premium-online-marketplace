// src/components/NavigationControls.jsx
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useImageStore } from "../store/imageStore";

function IconNavButton({ onClick, label, className = "", children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={className}
    >
      {children}
    </button>
  );
}

export function PreviousButton({ onClick, className = "rail-button" }) {
  return (
    <IconNavButton
      onClick={onClick}
      label="Previous image"
      className={className}
    >
      <ChevronLeftIcon size={18} />
    </IconNavButton>
  );
}

export function NextButton({ onClick, className = "rail-button" }) {
  return (
    <IconNavButton onClick={onClick} label="Next image" className={className}>
      <ChevronRightIcon size={18} />
    </IconNavButton>
  );
}

export default function NavigationControls() {
  const { currentIndex, goToPrevious, goToNext, images } = useImageStore();

  return (
    <div className="viewer-bar">
      <span>
        {images.length ? currentIndex + 1 : 0} / {images.length}
      </span>

      <div className="viewer-controls">
        <PreviousButton onClick={goToPrevious} />
        <NextButton onClick={goToNext} />
      </div>
    </div>
  );
}
