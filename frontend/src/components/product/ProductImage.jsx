import { useTheme } from "../../context/context";

const bgImages = ['/assets/productBg/1.webp', '/assets/productBg/2.webp', '/assets/productBg/3.webp', '/assets/productBg/4.webp'];
const darkBgImages = ['/assets/productBg/d1.webp', '/assets/productBg/d2.webp', '/assets/productBg/d3.webp', '/assets/productBg/d4.webp'];

export default function ProductImage({ src, alt, className, idx }) {
  const { isDark } = useTheme();

  const bg = !isDark
    ? bgImages[idx % bgImages.length]
    : darkBgImages[idx % darkBgImages.length];

  return (
    <div className="relative w-full h-50 justify-center items-center flex overflow-hidden rounded-xl">

      <div className={`absolute inset-0 h-full`}
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.6
        }} />
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        fetchPriority='low'
        className={`${className} animate-easeIn"
          }`}
      />
    </div>
  );
}
