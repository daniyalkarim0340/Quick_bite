const assetModules = import.meta.glob("/src/assets/**/*", {
  eager: true,
  import: "default",
});

export const resolveAsset = (path) => {
  if (!path) return path;
  if (typeof path !== "string") return path;
  if (path.startsWith("http") || path.startsWith("data:")) return path;

  if (assetModules[path]) return assetModules[path];

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  if (assetModules[withLeadingSlash]) return assetModules[withLeadingSlash];

  const srcPath = path.startsWith("/src/")
    ? path
    : `/src/${path.replace(/^\/?/, "")}`;
  if (assetModules[srcPath]) return assetModules[srcPath];

  return path;
};
