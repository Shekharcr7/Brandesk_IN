export default function BrandLogo({ dark = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center select-none ${
        dark ? 'rounded-xl bg-white px-3.5 py-2 shadow-xs' : ''
      } ${className}`}
    >
      <img
        src="/brandesk-logo.png"
        alt="Brandesk"
        width={156}
        height={36}
        className="h-8 sm:h-9 w-auto object-contain"
      />
    </span>
  );
}
