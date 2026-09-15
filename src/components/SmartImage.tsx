import { useState, ImgHTMLAttributes } from "react";

/**
 * Image with a shimmering skeleton placeholder that fades the photo in once
 * loaded. Never applies colour filters — photo rendering stays untouched.
 */
export default function SmartImage({ className = "", onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span className="relative block w-full h-full">
      {!loaded && <span className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />}
      <img
        {...props}
        className={`${className} img-fade ${loaded ? "is-loaded" : ""}`}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={() => setLoaded(true)}
      />
    </span>
  );
}
