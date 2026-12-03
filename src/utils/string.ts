export function slug(value: string | number | null | undefined) {
  if (value === null || value === undefined) return "";

  return String(value)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function snake(value: string | number | null | undefined) {
  if (value === null || value === undefined) return "";

  const words = String(value)
    .normalize("NFC")
    .replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1_$2")
    .replace(/([\p{Ll}\d])(\p{Lu})/gu, "$1_$2");

  return slug(words).replace(/-/g, "_");
}
