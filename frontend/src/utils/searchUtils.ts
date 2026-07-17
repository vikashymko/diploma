export const normalizeText = (text: string) =>
  text
    .toLowerCase()
    .trim()
    .replace(/ё/g, "е")
    .replace(/і/g, "и")
    .replace(/ї/g, "и")
    .replace(/є/g, "е")
    .replace(/ґ/g, "г")
    .replace(/[^a-zа-я0-9\s]/gi, "")