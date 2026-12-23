const VIDEO_EXTENSIONS = ['.mp4', '.webm', '.ogg', '.mov'];

export const isVideo = (url) =>
  Boolean(url) && VIDEO_EXTENSIONS.some((ext) => url.toLowerCase().endsWith(ext));
