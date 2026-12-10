import fs from 'node:fs';
import path from 'node:path';
import type { Project } from '@/content/projects';

const IMAGE_EXTENSIONS = ['.webp', '.png', '.jpg', '.jpeg', '.avif'];

/**
 * Resolves an existing screenshot file path under /public/projects/<slug>/
 * so real screenshots render immediately while missing files fall back safely.
 */
export function resolveProjectScreenshot(
  slug: string,
  nameOrFile: string | undefined
): string | null {
  if (!nameOrFile) return null;

  const baseDir = path.join(process.cwd(), 'public', 'projects', slug);
  if (!fs.existsSync(baseDir)) return null;

  if (IMAGE_EXTENSIONS.some((ext) => nameOrFile.toLowerCase().endsWith(ext))) {
    const candidate = path.join(baseDir, nameOrFile);
    return fs.existsSync(candidate) ? `/projects/${slug}/${nameOrFile}` : null;
  }

  for (const ext of IMAGE_EXTENSIONS) {
    const candidate = path.join(baseDir, `${nameOrFile}${ext}`);
    if (fs.existsSync(candidate)) {
      return `/projects/${slug}/${nameOrFile}${ext}`;
    }
  }

  return null;
}

export function resolveProjectLogo(slug: string): string | null {
  const baseDir = path.join(process.cwd(), 'public', 'projects', slug);
  if (!fs.existsSync(baseDir)) return null;

  for (const ext of IMAGE_EXTENSIONS) {
    const candidate = path.join(baseDir, `logo${ext}`);
    if (fs.existsSync(candidate)) {
      return `/projects/${slug}/logo${ext}`;
    }
  }
  return null;
}

export function resolveAllProjectScreenshots(
  project: Project
): Record<string, string> {
  const resolved: Record<string, string> = {};
  for (const shot of project.screenshots) {
    const found = resolveProjectScreenshot(project.slug, shot);
    if (found) {
      resolved[shot] = found;
    }
  }
  for (const feat of project.features) {
    if (feat.screenshot && !resolved[feat.screenshot]) {
      const found = resolveProjectScreenshot(project.slug, feat.screenshot);
      if (found) {
        resolved[feat.screenshot] = found;
      }
    }
  }
  return resolved;
}

export function warnDraftProjects(list: Project[]): void {
  if (process.env.NODE_ENV !== 'production') return;
  for (const p of list) {
    if (p.draft) {
      const notes = p.missingNotes?.join('; ') || 'unfinished content/assets';
      console.warn(`[MDP Draft Warning] Project "${p.name}" (${p.slug}): ${notes}`);
    }
  }
}
