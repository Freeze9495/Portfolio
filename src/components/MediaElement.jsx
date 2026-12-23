import { isVideo } from '../utils/media';

export const MediaElement = ({ src, alt, lazy = true }) => (
  isVideo(src) ? (
    <video src={src} loop muted playsInline controls aria-label={alt} />
  ) : (
    <img src={src} alt={alt} loading={lazy ? 'lazy' : 'eager'} />
  )
);
