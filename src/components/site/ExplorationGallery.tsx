import { useState, useEffect, useRef } from "react";
import { Play, Pause, MapPin, Sparkles, Maximize2, X, FolderKanban, ExternalLink } from "lucide-react";
import { GALLERY_ITEMS, type MediaItem } from "@/data/gallery";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Reveal } from "./primitives";

const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1UCKnaEbkKKoqWFR9qlmRsC_kdQUjZW6C?usp=sharing";

export function ExplorationGallery() {
  const [activeMedia, setActiveMedia] = useState<MediaItem | null>(null);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [isPaused, setIsPaused] = useState(false);

  // Continuous Running Carousel Autoplay
  useEffect(() => {
    if (!api || isPaused || playingVideoId || activeMedia) return;

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [api, isPaused, playingVideoId, activeMedia]);

  const toggleVideo = (id: string) => {
    const el = document.getElementById(`video-${id}`) as HTMLVideoElement | null;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlayingVideoId(id);
      setIsPaused(true);
    } else {
      el.pause();
      setPlayingVideoId(null);
    }
  };

  return (
    <div className="space-y-6">
      <Reveal>
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-border/80 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-primary animate-pulse" />
              <span className="label-mono text-primary font-semibold">Trips & Creative Exploration</span>
            </div>
            <h3 className="mt-2 text-2xl font-medium tracking-tight text-foreground md:text-3xl font-display">
              Beyond the Terminal & Codebase
            </h3>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <a
              href={DRIVE_FOLDER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2.5 text-xs font-mono font-medium text-primary shadow-sm transition-all hover:bg-primary hover:text-primary-foreground hover:scale-[1.02]"
            >
              <FolderKanban className="size-4" />
              <span>Full Google Drive Expedition Folder</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Auto-Running Carousel Container */}
      <div
        className="relative w-full"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          if (!playingVideoId && !activeMedia) setIsPaused(false);
        }}
      >
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="relative w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-6">
            {GALLERY_ITEMS.map((item) => (
              <CarouselItem
                key={item.id}
                className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div className="group relative flex h-[420px] flex-col overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-md transition-all hover:border-primary/50 hover:shadow-xl">
                  {/* Media Element */}
                  <div className="relative size-full overflow-hidden bg-elevated">
                    {item.type === "video" ? (
                      <div className="relative size-full">
                        <video
                          id={`video-${item.id}`}
                          src={item.url}
                          className="size-full object-cover"
                          loop
                          muted
                          playsInline
                          preload="metadata"
                        />
                        <button
                          type="button"
                          onClick={() => toggleVideo(item.id)}
                          className="absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity group-hover:bg-black/20"
                          aria-label={playingVideoId === item.id ? "Pause video" : "Play video"}
                        >
                          <span className="flex size-14 items-center justify-center rounded-full bg-background/90 text-foreground shadow-lg backdrop-blur-md transition-transform group-hover:scale-110">
                            {playingVideoId === item.id ? (
                              <Pause className="size-6 text-primary fill-primary" />
                            ) : (
                              <Play className="size-6 text-primary fill-primary ml-0.5" />
                            )}
                          </span>
                        </button>
                      </div>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}



                    {/* Expand Lightbox Button */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsPaused(true);
                        setActiveMedia(item);
                      }}
                      className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 border border-border/50 shadow-sm"
                      aria-label="Expand media preview"
                    >
                      <Maximize2 className="size-4" />
                    </button>

                    {/* Bottom Caption Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent p-5 pt-12 text-white">
                      <h4 className="font-display text-lg font-semibold leading-snug">{item.title}</h4>
                      {item.caption && (
                        <p className="mt-1 text-xs text-white/80 line-clamp-2">{item.caption}</p>
                      )}
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${isPaused ? "bg-amber-500" : "bg-emerald-500 animate-pulse"}`} />
              <span className="label-mono text-[0.65rem] text-muted-foreground">
                {isPaused ? "Carousel Paused (Hover / Media Play)" : "Continuous Running Carousel"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious className="static translate-y-0 h-10 w-10 border-border bg-surface hover:bg-accent hover:border-foreground" />
              <CarouselNext className="static translate-y-0 h-10 w-10 border-border bg-surface hover:bg-accent hover:border-foreground" />
            </div>
          </div>
        </Carousel>
      </div>

      {/* Mobile swipe hint */}
      <p className="flex items-center justify-center gap-1.5 text-[0.65rem] font-mono text-muted-foreground sm:hidden">
        <span className="animate-bounce inline-block">→</span> Swipe to explore more
      </p>

      {/* Lightbox Modal */}
      {activeMedia && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => {
            setActiveMedia(null);
            setIsPaused(false);
          }}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setActiveMedia(null);
                setIsPaused(false);
              }}
              className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur-md hover:bg-background border border-border"
              aria-label="Close popup"
            >
              <X className="size-5" />
            </button>

            {activeMedia.type === "video" ? (
              <video
                src={activeMedia.url}
                controls
                autoPlay
                className="max-h-[80vh] w-full rounded-2xl object-contain"
              />
            ) : (
              <img
                src={activeMedia.url}
                alt={activeMedia.title}
                className="max-h-[80vh] w-full rounded-2xl object-contain"
              />
            )}

            <div className="p-4 pt-3">
              <div className="flex items-center gap-2 text-xs font-mono text-primary">
                <MapPin className="size-3" /> {activeMedia.location}
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold">{activeMedia.title}</h3>
              {activeMedia.caption && (
                <p className="mt-1 text-sm text-muted-foreground">{activeMedia.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
