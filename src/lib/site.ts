// Where the app lives. Served under a path on the shared open-source host,
// so every absolute URL (assets, /data fetches, metadata) derives from these.
// next.config.ts reads BASE_PATH for `basePath`.
export const BASE_PATH = "/flytape";
export const SITE_URL = `https://opensource.solo.engineer${BASE_PATH}`;
