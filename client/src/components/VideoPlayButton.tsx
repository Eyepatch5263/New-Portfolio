import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import "../video-lightbox.css";

type VideoPlayButtonProps = {
  src: string;
  title: string;
  label?: string;
  variant?: "hero" | "thumbnail" | "briefing";
  className?: string;
};

export function VideoPlayButton({
  src,
  title,
  label,
  variant = "thumbnail",
  className = "",
}: VideoPlayButtonProps) {
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    if (video) void video.play().catch(() => undefined);
  }, [open, src]);

  return (
    <>
      <button
        type="button"
        className={`video-play-button video-play-button--${variant} ${className}`.trim()}
        aria-label={`Play ${title} walkthrough`}
        onClick={() => setOpen(true)}
      >
        <span className="video-play-button-icon" aria-hidden="true">
          <Play size={variant === "hero" ? 13 : 17} fill="currentColor" />
        </span>
        {label && <span className="video-play-button-label">{label}</span>}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="portfolio-video-dialog"
          showCloseButton={false}
          aria-label={`${title} video`}
        >
          <div className="portfolio-video-dialog-bar">
            <DialogTitle>{title}</DialogTitle>
            <DialogClose className="portfolio-video-dialog-close" aria-label="Close video">
              <X size={19} aria-hidden="true" />
            </DialogClose>
          </div>
          <div className="portfolio-video-dialog-stage">
            <video
              ref={videoRef}
              key={src}
              src={src}
              controls
              autoPlay
              playsInline
              preload="auto"
              aria-label={`${title} walkthrough video`}
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
