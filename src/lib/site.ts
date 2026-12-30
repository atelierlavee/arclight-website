export const REPO = "https://github.com/atelierlavee/arclight";
export const blob = (file: string) => `${REPO}/blob/main/${file}`;

export const NAV = [
  ["Features", "/features/"],
  ["Install", "/install/"],
  ["Docs", "/docs/"],
  ["Community", "/community/"],
] as const;

export const FEATURES = [
  ["Organise", "/features/organise/"],
  ["Watch", "/features/watch/"],
  ["Discover", "/features/discover/"],
  ["Ask and search", "/features/search/"],
  ["Privacy", "/features/privacy/"],
] as const;
