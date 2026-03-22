import { GalleryImage } from '@/types';

type GalleryGridProps = {
  images: GalleryImage[];
};

export default function GalleryGrid({ images }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image, index) => (
        <div key={index} className="overflow-hidden rounded-card">
          <div className="flex h-48 items-center justify-center bg-mint-50 text-mint-300">
            <svg className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="sr-only">{image.alt}</span>
          </div>
          {image.caption && (
            <p className="mt-2 text-center text-sm text-text-muted">{image.caption}</p>
          )}
        </div>
      ))}
    </div>
  );
}
