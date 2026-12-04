interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface LiveRelease {
  version: string;
  primaryUrl: string;
  primaryKind: string;
  primarySize: string;
  msiUrl: string | null;
  assets: Array<{
    name: string;
    downloadUrl: string;
    sizeLabel: string;
    kind: string;
  }>;
}

const CACHE_PREFIX = 'ajinkya_rel_';
const CACHE_TTL_MS = 10 * 60 * 1000;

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

function classifyAsset(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith('.exe')) return 'exe';
  if (lower.endsWith('.msi')) return 'msi';
  if (lower.endsWith('.apk')) return 'apk';
  if (lower.endsWith('.zip')) return 'zip';
  return 'other';
}

async function getLatest(repo: string): Promise<LiveRelease | null> {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_PREFIX + repo);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw) as { ts: number; data: LiveRelease };
      if (Date.now() - cached.ts < CACHE_TTL_MS) return cached.data;
    }

    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;

    const json = await res.json();
    const rawAssets: GitHubAsset[] = Array.isArray(json.assets) ? json.assets : [];
    const assets = rawAssets
      .filter((a) => !a.name.endsWith('.sig') && a.name !== 'latest.json')
      .map((a) => ({
        name: a.name,
        downloadUrl: a.browser_download_url,
        sizeLabel: formatBytes(a.size),
        kind: classifyAsset(a.name),
      }));

    if (assets.length === 0) return null;

    const priority = ['exe', 'apk', 'msi', 'zip'];
    const primary = priority.map((k) => assets.find((a) => a.kind === k)).find(Boolean) ?? assets[0];
    const msi = assets.find((a) => a.kind === 'msi') ?? null;

    const data: LiveRelease = {
      version: json.tag_name || '',
      primaryUrl: primary.downloadUrl,
      primaryKind: primary.kind.toUpperCase(),
      primarySize: primary.sizeLabel,
      msiUrl: msi ? msi.downloadUrl : null,
      assets,
    };

    sessionStorage.setItem(CACHE_PREFIX + repo, JSON.stringify({ ts: Date.now(), data }));
    return data;
  } catch {
    return null;
  }
}

export async function refreshLiveReleases(repos: Array<{ slug: string; repo: string; platform: string }>) {
  await Promise.all(
    repos.map(async ({ slug, repo, platform }) => {
      const rel = await getLatest(repo);
      if (!rel || !rel.version) return;

      document.querySelectorAll<HTMLElement>(`[data-live-version="${slug}"]`).forEach((el) => {
        el.textContent = el.dataset.withPlatform === 'true' ? `${rel.version} · ${platform}` : rel.version;
      });

      document.querySelectorAll<HTMLAnchorElement>(`[data-live-primary="${slug}"]`).forEach((el) => {
        el.href = rel.primaryUrl;
        const label = el.querySelector('[data-live-primary-label]');
        if (label) {
          const sizePart = rel.primarySize ? ` (${rel.primarySize})` : '';
          label.textContent = el.dataset.useVersionLabel === 'true'
            ? `Download ${rel.version}${sizePart}`
            : `Download ${rel.primaryKind}${sizePart}`;
        }
      });

      if (rel.msiUrl) {
        document.querySelectorAll<HTMLAnchorElement>(`[data-live-msi="${slug}"]`).forEach((el) => {
          el.href = rel.msiUrl!;
        });
      }

      document.querySelectorAll<HTMLAnchorElement>(`[data-live-asset-slug="${slug}"]`).forEach((el) => {
        const kind = el.dataset.liveAssetKind;
        const match = rel.assets.find((a) => a.kind === kind);
        if (!match) return;
        el.href = match.downloadUrl;
        const nameEl = el.querySelector('[data-live-asset-name]');
        const metaEl = el.querySelector('[data-live-asset-meta]');
        if (nameEl) nameEl.textContent = match.name;
        if (metaEl) {
          const size = match.sizeLabel || match.kind.toUpperCase();
          metaEl.textContent = el.dataset.metaFormat === 'detail'
            ? `${match.kind.toUpperCase()} · ${size}`
            : `${rel.version} · ${size}`;
        }
      });
    })
  );
}
