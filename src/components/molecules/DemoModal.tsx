import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { useLenis } from "lenis/react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { siteContent } from "../../content/siteContent";

const { demo, settings } = siteContent;

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

// Shown when settings.demoVideoUrl is empty.
const tourSlides = demo.slides;

const isVideoFile = (url: string) => /\.(mp4|webm|ogg)(\?|#|$)/i.test(url);

const DemoModal = ({ open, onClose }: DemoModalProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lenis = useLenis();
  const [slide, setSlide] = useState(0);
  const videoUrl = settings.demoVideoUrl.trim();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      lenis?.stop();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open, lenis]);

  // Fires for Escape, the close button and backdrop clicks.
  const handleClose = () => {
    lenis?.start();
    setSlide(0);
    onClose();
  };

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) dialogRef.current.close();
  };

  const goTo = (index: number) =>
    setSlide((index + tourSlides.length) % tourSlides.length);

  const handleKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (videoUrl) return;
    if (e.key === "ArrowRight") goTo(slide + 1);
    if (e.key === "ArrowLeft") goTo(slide - 1);
  };

  const current = tourSlides[slide];

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      aria-label={demo.dialogLabel}
      data-lenis-prevent
      className="m-auto w-[min(94vw,64rem)] max-h-[92dvh] overflow-visible bg-transparent p-0 backdrop:bg-primary-darkest/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative rounded-3xl bg-primary-100 p-2 shadow-2xl sm:p-4">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close demo"
          className="absolute -top-3 -right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black text-secondary-400 shadow-lg transition hover:scale-105"
        >
          <FiX size={22} aria-hidden="true" />
        </button>

        {open && videoUrl ? (
          <div className="aspect-video overflow-hidden rounded-2xl bg-black">
            {isVideoFile(videoUrl) ? (
              <video
                src={videoUrl}
                controls
                autoPlay
                playsInline
                className="h-full w-full"
              />
            ) : (
              <iframe
                src={videoUrl}
                title={demo.dialogLabel}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            )}
          </div>
        ) : (
          <>
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-gray-200 bg-white">
              <span className="absolute top-3 left-3 z-10 rounded-full bg-secondary-300 px-3 py-1 text-xs font-bold text-secondary-darkest">
                {demo.tourLabel} · {slide + 1}/{tourSlides.length}
              </span>
              <img
                key={current.title}
                src={current.image}
                alt={current.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-4 px-2 pt-4 pb-1 sm:flex-row sm:items-center sm:justify-between">
              <div aria-live="polite">
                <p className="font-heading text-xl font-extrabold text-gray-900 sm:text-2xl">
                  {current.title}
                </p>
                <p className="mt-1 max-w-xl text-sm text-gray-600 sm:text-base">
                  {current.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => goTo(slide - 1)}
                  aria-label="Previous screen"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-gray-300 transition hover:border-black"
                >
                  <FiChevronLeft size={20} aria-hidden="true" />
                </button>
                <div className="flex gap-1.5">
                  {tourSlides.map((s, index) => (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => goTo(index)}
                      aria-label={`Show ${s.title}`}
                      aria-current={index === slide}
                      className={`h-2.5 cursor-pointer rounded-full transition-all ${
                        index === slide
                          ? "w-6 bg-primary-600"
                          : "w-2.5 bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => goTo(slide + 1)}
                  aria-label="Next screen"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black text-secondary-400 transition hover:scale-105"
                >
                  <FiChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
};

export default DemoModal;
