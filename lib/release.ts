import { RELEASES } from "./content";

export type Downloads = {
  version: string | null;
  page: string;
  macArm: string; macIntel: string; windows: string; deb: string; appImage: string; android: string;
};

/**
 * The newest release's own update file. Unlike the GitHub API, which refuses
 * unsigned requests from shared Cloudflare addresses, it has no rate limit.
 */
const LATEST = `${RELEASES}/latest/download`;

/** Direct links to the newest published installers, refreshed every 10 minutes. Falls back to the releases page. */
export async function getDownloads(): Promise<Downloads> {
  const fallback: Downloads = {
    version: null, page: RELEASES,
    macArm: RELEASES, macIntel: RELEASES, windows: RELEASES, deb: RELEASES, appImage: RELEASES, android: RELEASES,
  };
  try {
    const res = await fetch(`${LATEST}/latest-mac.yml`, { next: { revalidate: 600 } });
    if (!res.ok) return fallback;
    const version = /^version:\s*['"]?([0-9][0-9A-Za-z.-]*)/m.exec(await res.text())?.[1];
    if (!version) return fallback;
    const file = (name: string) => `${RELEASES}/download/v${version}/OrraBot-${version}-${name}`;
    return {
      version,
      page: `${RELEASES}/tag/v${version}`,
      macArm: file("arm64.dmg"),
      macIntel: file("x64.dmg"),
      windows: file("setup.exe"),
      deb: file("amd64.deb"),
      appImage: file("x86_64.AppImage"),
      android: file("android.apk"),
    };
  } catch {
    return fallback;
  }
}
