import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((src, index) => (
        <div key={src} className="relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-sm shadow-slate-200/40 dark:bg-slate-900 dark:shadow-none">
          <Image src={src} alt={`Toy image ${index + 1}`} width={900} height={700} className="h-full w-full object-cover" />
        </div>
      ))}
    </div>
  );
}
