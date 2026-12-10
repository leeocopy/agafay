import fs from 'fs';
import path from 'path';

export interface MigratedPageData {
  route: string;
  lang: string;
  title: string;
  description: string;
  ogLocale: string;
  ogImage: string;
  bodyClass: string;
  headStyles: string;
  jsonLd: string[];
  bodyHtml: string;
  hasReserveWidget: boolean;
}

interface ManifestEntry {
  slugKey: string;
  lang: string;
  title: string;
}

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content');

export function getManifest(): Record<string, ManifestEntry> {
  const p = path.join(CONTENT_DIR, 'manifest.json');
  return JSON.parse(fs.readFileSync(p, 'utf-8')) as Record<string, ManifestEntry>;
}

export function getAllRoutes(): string[] {
  return Object.keys(getManifest());
}

export function getPageData(slugSegments?: string[]): MigratedPageData | null {
  const route =
    !slugSegments || slugSegments.length === 0
      ? '/'
      : '/' + slugSegments.join('/');
  const manifest = getManifest();
  const entry = manifest[route];
  if (!entry) return null;
  const filePath = path.join(CONTENT_DIR, 'pages', `${entry.slugKey}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as MigratedPageData;
}

