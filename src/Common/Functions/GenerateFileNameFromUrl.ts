export const generateFileNameFromUrl = (url: string): string | null => {
  const urlParts = url.split("/");
  const lastPart = urlParts[urlParts.length - 1];
  const [fileName] = lastPart.split("?"); // Remove query parameters
  return fileName || null;
};
