import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import gfm from 'remark-gfm';

export type ContentLink = {
  title: string;
  href: string; // URL path starting with /
  isDirectory: boolean;
};

// Special cases that need custom mapping
const SPECIAL_TITLE_MAP: Record<string, string> = {
  'huydongvon': 'Huy động vốn',
  'the': 'Thẻ',
  'tin_dung': 'Tín dụng',
  'ngan_hang_dien_tu': 'Ngân hàng điện tử',
  'kinh_doanh_ngoai_hoi': 'Kinh doanh ngoại hối',
  'thanh_toan_trong_nuoc': 'Thanh toán trong nước',
  'dich_vu_kieu_hoi': 'Dịch vụ kiều hối',
  'dich_vu_ngan_quy_va_quan_ly_tien_te': 'Dịch vụ ngân quỹ và quản lý tiền tệ',
  'dich_vu_dai_ly_bao_hiem_voi_abic_va_dich_vu_khac': 'Dịch vụ đại lý bảo hiểm với ABIC và dịch vụ khác'
};

function getDisplayTitle(folderName: string): string {
  // Check special cases first
  if (SPECIAL_TITLE_MAP[folderName]) {
    return SPECIAL_TITLE_MAP[folderName];
  }
  
  // Convert underscore format to proper Vietnamese title
  // Example: nhóm_bảo_hiểm_cháy_nổ -> Nhóm bảo hiểm cháy nổ
  return folderName
    .split('_')
    .map(word => {
      // Capitalize first letter of each word
      if (word.length === 0) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export type ContentPage = {
  title: string;
  html?: string;
  links?: ContentLink[];
  href: string;
};

// Root of the content directory. Prefer ./content inside the app, fallback to ../content (repo root)
const LOCAL_CONTENT = path.resolve(process.cwd(), 'content');
const PARENT_CONTENT = path.resolve(process.cwd(), '../content');
const CONTENT_ROOT = fs.existsSync(LOCAL_CONTENT) ? LOCAL_CONTENT : PARENT_CONTENT;

function ensureInsideContent(fullPath: string): void {
  const rootWithSep = CONTENT_ROOT.endsWith(path.sep)
    ? CONTENT_ROOT
    : CONTENT_ROOT + path.sep;
  const normalized = path.resolve(fullPath) + path.sep;
  if (!normalized.startsWith(rootWithSep)) {
    throw new Error('Path traversal detected');
  }
}

function encodeHrefFromRelative(relativePath: string): string {
  const segments = relativePath.split(path.sep).filter(Boolean);
  const encoded = segments.map((s) => encodeURIComponent(s));
  return '/' + encoded.join('/');
}

function decodeSegmentsToRelative(segments: string[] | undefined): string {
  if (!segments || segments.length === 0) return '';
  const decoded = segments.map((s) => decodeURIComponent(s));
  // Disallow parent references
  if (decoded.some((s) => s === '..' || s === '.')) {
    throw new Error('Invalid path segments');
  }
  return decoded.join(path.sep);
}

function readDirSafe(dir: string): string[] {
  try {
    return fs.readdirSync(dir);
  } catch {
    return [];
  }
}

function isMarkdownFile(fileName: string): boolean {
  return fileName.toLowerCase().endsWith('.md');
}

export function listAllEntries(): ContentLink[] {
  const results: ContentLink[] = [];

  function walk(currentDir: string, relativeDir: string) {
    const entries = readDirSafe(currentDir);
    for (const entry of entries) {
      const full = path.join(currentDir, entry);
      const rel = path.join(relativeDir, entry);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        results.push({
          title: getDisplayTitle(entry),
          href: encodeHrefFromRelative(rel),
          isDirectory: true,
        });
        walk(full, rel);
      } else if (isMarkdownFile(entry)) {
        const baseTitle = entry.replace(/\.md$/i, '');
        results.push({
          title: getDisplayTitle(baseTitle),
          href: encodeHrefFromRelative(rel.replace(/\.md$/i, '')),
          isDirectory: false,
        });
      }
    }
  }

  walk(CONTENT_ROOT, '');
  // Ensure unique and sorted by href for stability
  const unique = new Map<string, ContentLink>();
  for (const link of results) {
    unique.set(link.href, link);
  }
  return Array.from(unique.values()).sort((a, b) => a.href.localeCompare(b.href, 'vi'));
}

export function listChildrenAt(segments?: string[]): ContentLink[] {
  const rel = decodeSegmentsToRelative(segments);
  const fsDir = path.join(CONTENT_ROOT, rel);
  ensureInsideContent(fsDir);
  const stat = fs.existsSync(fsDir) ? fs.statSync(fsDir) : undefined;
  const children: ContentLink[] = [];

  if (stat && stat.isDirectory()) {
    for (const entry of readDirSafe(fsDir)) {
      const full = path.join(fsDir, entry);
      const statChild = fs.statSync(full);
      if (statChild.isDirectory()) {
        const href = encodeHrefFromRelative(path.join(rel, entry));
        children.push({ title: getDisplayTitle(entry), href, isDirectory: true });
      } else if (isMarkdownFile(entry)) {
        const name = entry.replace(/\.md$/i, '');
        const href = encodeHrefFromRelative(path.join(rel, name));
        children.push({ title: getDisplayTitle(name), href, isDirectory: false });
      }
    }
  }

  return children.sort((a, b) => a.title.localeCompare(b.title, 'vi'));
}

export async function getPageAt(segments?: string[]): Promise<ContentPage | null> {
  const rel = decodeSegmentsToRelative(segments);
  const fsDir = path.join(CONTENT_ROOT, rel);
  ensureInsideContent(fsDir);

  if (!fs.existsSync(fsDir)) {
    // Try matching a markdown file if segments point to a file without extension
    const tryMd = fsDir + '.md';
    if (fs.existsSync(tryMd)) {
      const file = fs.readFileSync(tryMd, 'utf8');
      const { content, data } = matter(file);
      const processed = await remark().use(gfm).use(html).process(content);
      const contentHtml = String(processed);
      const baseTitle = path.basename(rel) || 'Untitled';
      const title = (data.title as string) || getDisplayTitle(baseTitle) || baseTitle;
      return { title, html: contentHtml, href: encodeHrefFromRelative(rel) };
    }
    return null;
  }

  const stat = fs.statSync(fsDir);
  if (stat.isDirectory()) {
    // Directory listing page
    const title = rel ? getDisplayTitle(path.basename(rel)) : 'Nội dung';
    const links = listChildrenAt(segments);
    return { title, links, href: encodeHrefFromRelative(rel) };
  }

  if (stat.isFile() && isMarkdownFile(fsDir)) {
    const file = fs.readFileSync(fsDir, 'utf8');
    const { content, data } = matter(file);
    const processed = await remark().use(gfm).use(html).process(content);
    const contentHtml = String(processed);
    const baseTitle = path.basename(rel).replace(/\.md$/i, '') || 'Untitled';
    const title = (data.title as string) || getDisplayTitle(baseTitle) || baseTitle;
    const cleanRel = rel.replace(/\.md$/i, '');
    return { title, html: contentHtml, href: encodeHrefFromRelative(cleanRel) };
  }

  return null;
}

export function allParams(): { slug?: string[] }[] {
  const links = listAllEntries();
  const params = new Map<string, true>();
  // Include directories and files
  for (const link of links) {
    const cleaned = link.href.replace(/^\//, '');
    const key = cleaned;
    params.set(key, true);
  }
  // Also include root
  return [{}, ...Array.from(params.keys()).map((key) => ({ slug: key ? key.split('/') : undefined }))];
}