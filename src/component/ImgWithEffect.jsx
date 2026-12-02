import Image from "next/image";
import Link from "next/link";

const ImageWithEffect = ({
  src,
  alt,
  width,
  height,
  color,
  gColor,
  border,
  href,
}) => {
  const handleMouseOver = (e) => {
    e.currentTarget.parentNode.style.boxShadow = `0 0 100px ${gColor}`;
  };

  const handleMouseOut = (e) => {
    e.currentTarget.parentNode.style.boxShadow = "0 0 0 transparent";
  };

  return (
    <div
      className={`relative inline-block mx-4 overflow-hidden group transition-shadow duration-300 ${border}`}
    >
      <div
        className="w-full h-auto overflow-hidden group"
        style={{
          boxShadow: "0 0 0 transparent",
        }}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized={src.endsWith(".svg")}
            className={`w-[60px] lg:w-[70px] transition duration-300 ${
              src.includes("github")
                ? "dark:invert hover:brightness-90"
                : "grayscale contrast-50 hover:filter-none"
            }`}
            style={{
              position: "relative",
              zIndex: "1",
            }}
          />
        </Link>
      </div>
      <div
        className={`absolute inset-0 ${color} opacity-0 group-hover:opacity-50 transition duration-300 items-center justify-center`}
      ></div>
    </div>
  );
};

export default ImageWithEffect;
