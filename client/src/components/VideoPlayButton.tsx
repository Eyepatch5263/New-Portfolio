import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import "../video-lightbox.css";

const MOBILE_VIDEO_SOURCES: Record<string, string> = {
  "/videos/portfolio-intro.mp4": "/videos/mobile/portfolio-intro.mp4",
  "/videos/explain-bytes.mp4": "/videos/mobile/explain-bytes.mp4",
  "/videos/anima.mp4": "/videos/mobile/anima.mp4",
  "/videos/blog.mp4": "/videos/mobile/blog.mp4",
  "/videos/chat.mp4": "/videos/mobile/chat.mp4",
};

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
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const mobileSrc = MOBILE_VIDEO_SOURCES[src];
  const selectedSrc = isMobileViewport && mobileSrc ? mobileSrc : src;
  const isPortraitVideo = Boolean(mobileSrc && isMobileViewport);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 600px)");
    const updateViewport = () => setIsMobileViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    if (video) void video.play().catch(() => undefined);
  }, [open, selectedSrc]);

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
          <div className={`portfolio-video-dialog-stage${isPortraitVideo ? " portfolio-video-dialog-stage--portrait" : ""}`}>
            <video
              ref={videoRef}
              key={selectedSrc}
              src={selectedSrc}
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
