const GLASS_MARK_URL =
  "https://res.cloudinary.com/ece5jmhy/image/upload/v1797847617/glass-mark.png";

export default function GlassMark({ alt = "", className = "" }) {
  return (
    <img
      src={GLASS_MARK_URL}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`object-contain mix-blend-screen contrast-[1.35] ${className}`}
    />
  );
}
