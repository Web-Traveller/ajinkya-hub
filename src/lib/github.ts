import type { FallbackAsset } from '../data/projects';

export interface ReleaseAsset {
  name: string;
  downloadUrl: string;
  sizeLabel: string;
  kind: 'exe' | 'msi' | 'apk' | 'zip' | 'other';
}

export interface ReleaseInfo {
  version: string;
  publishedAt: string | null;
  releasePageUrl: string;
  primaryAsset: ReleaseAsset | null;
  assets: ReleaseAsset[];
  notes: string | null;
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  return `${value.toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function classifyAsset(name: string): ReleaseAsset['kind'] {
  const lower = name.toLowerCase();
  if (lower.endsWith('.exe')) return 'exe';
  if (lower.endsWith('.msi')) return 'msi';
  if (lower.endsWith('.apk')) return 'apk';
  if (lower.endsWith('.zip')) return 'zip';
  return 'other';
}

function pickPrimaryAsset(assets: ReleaseAsset[]): ReleaseAsset | null {
  const priority: ReleaseAsset['kind'][] = ['exe', 'apk', 'msi', 'zip'];
  for (const kind of priority) {
    const match = assets.find((a) => a.kind === kind);
    if (match) return match;
  }
  return assets[0] ?? null;
}

function buildFallbackAssets(
  repo: string,
  version: string,
  fallbackAssets: FallbackAsset[]
): ReleaseAsset[] {
  return fallbackAssets.map((a) => ({
    name: a.name,
    downloadUrl: `https://github.com/${repo}/releases/download/${version}/${a.name}`,
    sizeLabel: a.sizeLabel,
    kind: a.kind,
  }));
}

export async function fetchLatestRelease(
  repo: string,
  fallbackVersion: string,
  fallbackAssets: FallbackAsset[] = []
): Promise<ReleaseInfo> {
  const releasePageUrl = `https://github.com/${repo}/releases/latest`;
  const defaultAssets = buildFallbackAssets(repo, fallbackVersion, fallbackAssets);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'ajinkya-is-a-dev-hub',
    };

    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers,
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) {
      return {
        version: fallbackVersion,
        publishedAt: null,
        releasePageUrl,
        primaryAsset: pickPrimaryAsset(defaultAssets),
        assets: defaultAssets,
        notes: null,
      };
    }

    const data = await res.json();
    const rawAssets: Array<{ name: string; browser_download_url: string; size: number }> =
      Array.isArray(data.assets) ? data.assets : [];

    // Filter out signature/updater metadata files from primary download buttons
    const downloadableAssets: ReleaseAsset[] = rawAssets
      .filter((a) => !a.name.endsWith('.sig') && a.name !== 'latest.json')
      .map((a) => ({
        name: a.name,
        downloadUrl: a.browser_download_url,
        sizeLabel: formatBytes(a.size),
        kind: classifyAsset(a.name),
      }));

    const finalAssets = downloadableAssets.length > 0 ? downloadableAssets : defaultAssets;

    return {
      version: data.tag_name || fallbackVersion,
      publishedAt: data.published_at ?? null,
      releasePageUrl: data.html_url || releasePageUrl,
      primaryAsset: pickPrimaryAsset(finalAssets),
      assets: finalAssets,
      notes: typeof data.body === 'string' && data.body.trim().length > 0 ? data.body.trim() : null,
    };
  } catch {
    return {
      version: fallbackVersion,
      publishedAt: null,
      releasePageUrl,
      primaryAsset: pickPrimaryAsset(defaultAssets),
      assets: defaultAssets,
      notes: null,
    };
  }
}
