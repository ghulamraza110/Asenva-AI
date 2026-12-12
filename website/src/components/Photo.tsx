interface Props {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}

export function Photo({ name, alt, className = "", sizes = "100vw", eager }: Props) {
  return (
    <img
      src={`/photos/${name}-1800.webp`}
      srcSet={`/photos/${name}-800.webp 800w, /photos/${name}-1800.webp 1800w`}
      sizes={sizes}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`bg-tile object-cover ${className}`}
    />
  );
}
