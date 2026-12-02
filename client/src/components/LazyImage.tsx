interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  onLoad?: () => void;
  width?: number | string;
  height?: number | string;
  fetchPriority?: 'high' | 'low' | 'auto';
  loading?: 'lazy' | 'eager';
}

/**
 * Image du showroom.
 *
 * Avant : un IntersectionObserver remplacait un placeholder SVG gris par la
 * vraie image au defilement. Comme l'observateur n'existe pas au pre-rendu,
 * le HTML servi aux moteurs ne contenait que le placeholder : aucune des
 * realisations n'etait indexable, ni par Google Images ni par les robots qui
 * n'executent pas JavaScript.
 *
 * Maintenant : la vraie adresse est rendue directement dans le HTML, et le
 * differe est confie a l'attribut natif loading="lazy", gere par tous les
 * navigateurs modernes et compris par Google.
 */
export default function LazyImage({
  src,
  alt,
  className = '',
  onLoad,
  width,
  height,
  fetchPriority = 'auto',
  loading = 'lazy',
}: LazyImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onLoad={onLoad}
      // Dimensions explicites : evite le decalage de mise en page au chargement.
      width={width ?? 800}
      height={height ?? 600}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
    />
  );
}
