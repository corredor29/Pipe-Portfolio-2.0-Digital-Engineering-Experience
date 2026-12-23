import { imageUrl } from '@/shared/lib/images';
import type { ProjectImage } from '../types/legacy-project.types';
export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  return (
    <div className="gallery">
      {images.map((image) => (
        <img
          key={image.src}
          src={imageUrl(image.src)}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}
