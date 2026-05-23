interface ImagePlaceholderProps {
  imagePath: string;
  caption?: string | null;
  className?: string;
}

export default function ImagePlaceholder({ imagePath, caption, className = "" }: ImagePlaceholderProps) {
  const filename = imagePath.split("/").pop() ?? imagePath;

  return (
    <figure className={`my-10 ${className}`}>
      <div
        className="w-full flex flex-col items-center justify-center border border-border"
        style={{
          background: "hsl(40 20% 88%)",
          minHeight: "220px",
          padding: "2rem",
        }}
      >
        <p
          className="text-center"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.65rem",
            color: "hsl(30 10% 55%)",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          [image placeholder]
        </p>
        <p
          className="mt-2 text-center"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.6rem",
            color: "hsl(30 10% 65%)",
            letterSpacing: "0.04em",
          }}
        >
          {filename}
        </p>
      </div>
      {caption && (
        <figcaption
          className="mt-3"
          style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: "0.75rem",
            color: "hsl(30 10% 45%)",
            lineHeight: 1.6,
            letterSpacing: "0.01em",
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
