// Designed artwork that replaces the code-drawn banners (components/art-banner.tsx) slot by slot.
// The designer's brief lists every slot, its size and its file name; files go under apps/web/public/art/.
// Add a slot here once its files are in place — until then the slot keeps its code-drawn art.

export interface ArtAsset {
  /** desktop file, relative to public/art (e.g. "hero/pomegranate-desktop.webp") */
  desktop: string;
  /** phone file; the desktop file is used when it is missing */
  mobile?: string;
  /** the headline and button are part of the picture: the live text is then kept for screen readers only */
  textInImage?: boolean;
}

/** slot id (see the brief) → files */
export const ART: Record<string, ArtAsset> = {
  // "hero/pomegranate": { desktop: "hero/pomegranate-desktop.webp", mobile: "hero/pomegranate-mobile.webp" },
};

// next/image and plain <img> do not add basePath to string sources (static hosting under /nobar)
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function artAsset(slot: string | undefined): (ArtAsset & { desktopSrc: string; mobileSrc: string }) | null {
  const a = slot ? ART[slot] : undefined;
  if (!a) return null;
  return { ...a, desktopSrc: `${BASE}/art/${a.desktop}`, mobileSrc: `${BASE}/art/${a.mobile ?? a.desktop}` };
}
