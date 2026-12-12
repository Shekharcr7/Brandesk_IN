import { SERVICE_CATEGORIES } from '../data/services';

export default function VisualMockup({
  categorySlug,
  className = 'aspect-[4/3]',
  priority = false,
  zoomOnHover = false,
}) {
  const category =
    SERVICE_CATEGORIES.find((c) => c.slug === categorySlug) ||
    SERVICE_CATEGORIES[0];

  return (
    <div className={`relative w-full overflow-hidden bg-[#EDE8E0] ${className}`}>
      <img
        src={category.image}
        alt={category.imageAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${
          zoomOnHover
            ? 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
            : ''
        }`}
      />
    </div>
  );
}
