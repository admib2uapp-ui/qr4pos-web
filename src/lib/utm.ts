import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const UTM_STORAGE_KEY = "qr4pos_utm_params";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export type UtmParams = Partial<Record<(typeof UTM_KEYS)[number], string>> & {
  landing_path?: string;
};

export function captureUtmFromSearch(search: string, pathname?: string): UtmParams {
  const params = new URLSearchParams(search);
  const existing = getStoredUtm();
  let updated = false;
  const next: UtmParams = { ...existing };

  for (const key of UTM_KEYS) {
    const val = params.get(key);
    if (val) {
      next[key] = val;
      updated = true;
    }
  }

  if (pathname && !next.landing_path) {
    next.landing_path = pathname;
    updated = true;
  }

  if (updated) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  return next;
}

export function getStoredUtm(): UtmParams {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function buildSegmentUtmHref(path: string, campaign = "segment_page"): string {
  const slug = path.replace(/^\//, "") || "home";
  const params = new URLSearchParams({
    utm_source: "qr4pos_site",
    utm_medium: "internal_nav",
    utm_campaign: campaign,
    utm_content: slug,
  });
  return `${path}?${params.toString()}`;
}

export function formatUtmTag(): string {
  const utm = getStoredUtm();
  const parts = UTM_KEYS.filter((k) => utm[k]).map((k) => `${k}=${utm[k]}`);
  if (utm.landing_path) {
    parts.push(`page=${utm.landing_path}`);
  }
  return parts.length > 0 ? ` [${parts.join(", ")}]` : "";
}

export function UtmTracker() {
  const location = useLocation();

  useEffect(() => {
    captureUtmFromSearch(location.search, location.pathname);
  }, [location.search, location.pathname]);

  return null;
}
