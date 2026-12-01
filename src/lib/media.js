const YT = /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/;
const VM = /vimeo\.com\/(?:video\/)?(\d+)/;

export function getEmbed(url = '') {
  const y = url.match(YT);
  if (y) return { provider: 'youtube', id: y[1], src: `https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1&rel=0&playsinline=1` };
  const v = url.match(VM);
  if (v) return { provider: 'vimeo', id: v[1], src: `https://player.vimeo.com/video/${v[1]}?autoplay=1` };
  return null;
}

export function getThumbnail(p) {
  if (p.thumbnail) return p.thumbnail;
  const e = getEmbed(p.video);
  return e?.provider === 'youtube' ? `https://img.youtube.com/vi/${e.id}/hqdefault.jpg` : '';
}

// Hover/loop source: the short preview if there is one, else the local video itself.
export function getPreviewSrc(p) {
  if (p.preview) return p.preview;
  return p.video && !getEmbed(p.video) ? p.video : '';
}

export const getAspect = (p) => (p.aspect || '9/16').replace(':', '/');
