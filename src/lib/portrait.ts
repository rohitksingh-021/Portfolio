import fs from "node:fs";
import path from "node:path";

const AUTO_PORTRAIT_CANDIDATES = [
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "profile.webp",
  "profile.avif",
  "portrait.jpg",
  "portrait.jpeg",
  "portrait.png",
  "portrait.webp",
  "portrait.avif",
  "rohit.jpg",
  "rohit.jpeg",
  "rohit.png",
  "rohit.webp",
  "avatar.jpg",
  "avatar.png",
  "avatar.webp",
] as const;

function publicFileExists(relativePublicPath: string): boolean {
  const cleanPath = relativePublicPath.replace(/^\/+/, "");
  if (!cleanPath) return false;

  const fullPath = path.join(process.cwd(), "public", cleanPath);
  try {
    const stat = fs.statSync(fullPath);
    return stat.isFile() && stat.size > 0;
  } catch {
    return false;
  }
}

export function resolvePortraitSrc(configuredSrc?: string | null): string | null {
  const trimmed = configuredSrc?.trim();

  if (trimmed) {
    if (
      trimmed.startsWith("http://") ||
      trimmed.startsWith("https://") ||
      trimmed.startsWith("data:")
    ) {
      return trimmed;
    }

    if (trimmed.startsWith("/")) {
      return publicFileExists(trimmed) ? trimmed : null;
    }

    const normalized = `/images/${trimmed}`;
    return publicFileExists(normalized) ? normalized : null;
  }

  for (const filename of AUTO_PORTRAIT_CANDIDATES) {
    const candidatePath = `/images/${filename}`;
    if (publicFileExists(candidatePath)) {
      return candidatePath;
    }
  }

  return null;
}
