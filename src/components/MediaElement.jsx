import media from '../data/media.json';
import { isVideo } from '../utils/media';

// src : nom du fichier dans media-src/. Les versions optimisées et leurs dimensions viennent de media.json.
export const MediaElement = ({ src, alt, sizes = '(max-width: 900px) 90vw, 900px', lazy = true, ...props }) => {
  const file = media[src];

  if (isVideo(src)) {
    return (
      <video
        src={file.src}
        poster={file.poster}
        width={file.w}
        height={file.h}
        preload="none"
        loop
        muted
        playsInline
        controls
        aria-label={alt}
        {...props}
      />
    );
  }

  return (
    <img
      src={file.src}
      srcSet={file.srcSet}
      sizes={file.srcSet && sizes}
      width={file.w}
      height={file.h}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      {...props}
    />
  );
};
