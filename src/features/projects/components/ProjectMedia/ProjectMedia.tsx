import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';
import type { ExhibitionMedia } from '../../types/exhibition.types';
interface MediaSelection {
  media: ExhibitionMedia;
  alt: string;
  caption: string;
  trigger: HTMLElement;
}
const MediaContext = createContext<(selection: MediaSelection) => void>(
  () => {},
);
export function ProjectMediaProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation('exhibition');
  const [selection, setSelection] = useState<MediaSelection | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!selection) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    dialog.current?.showModal();
    close.current?.focus({ preventScroll: true });
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [selection]);
  return (
    <MediaContext.Provider value={setSelection}>
      {children}
      <dialog
        ref={dialog}
        className="work-lightbox"
        aria-label={t('imageViewer')}
        onClose={() => {
          const trigger = selection?.trigger;
          setSelection(null);
          if (trigger?.isConnected) trigger.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.key === 'Tab') {
            event.preventDefault();
            close.current?.focus();
          }
        }}
      >
        <div className="work-lightbox-toolbar">
          <span>{selection?.caption}</span>
          <button
            ref={close}
            type="button"
            onClick={() => dialog.current?.close()}
          >
            {t('close')}
            <span aria-hidden="true">×</span>
          </button>
        </div>
        {selection && (
          <img
            src={selection.media.src}
            width={selection.media.width}
            height={selection.media.height}
            alt={selection.alt}
          />
        )}
      </dialog>
    </MediaContext.Provider>
  );
}
export function ProjectMedia({
  media,
  alt,
  caption,
  className = '',
  sizes = '(max-width:672px) 90vw, 80vw',
}: {
  media: ExhibitionMedia;
  alt: string;
  caption: string;
  className?: string;
  sizes?: string;
}) {
  const open = useContext(MediaContext);
  const { t } = useTranslation('exhibition');
  return (
    <figure className={`work-media ${className}`}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t('openImage', { name: alt })}
        onClick={(event) =>
          open({ media, alt, caption, trigger: event.currentTarget })
        }
      >
        <img
          src={media.src}
          srcSet={media.srcSet}
          sizes={sizes}
          width={media.width}
          height={media.height}
          alt={alt}
          loading="lazy"
          decoding="async"
        />
        <span className="work-expand" aria-hidden="true">
          ↗
        </span>
      </button>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
