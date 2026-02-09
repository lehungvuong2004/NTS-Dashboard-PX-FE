export const waitFor = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export function formatToTy(value: number | string): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null) return null;

  // Chuyển string có dấu , thành number
  const num = typeof value === "string" ? Number(value.replace(",", ".")) : value;

  if (isNaN(num)) return null;

  // Chia cho 1 tỷ
  const ty = num / 1_000_000_000;

  // Làm tròn 1 chữ số thập phân
  const rounded = Math.round(ty * 10) / 10;

  // Format theo kiểu VN: dùng dấu ,
  const formatted = Number.isInteger(rounded) ? rounded.toString() : rounded.toFixed(1).replace(".", ",");

  return `${formatted} tỷ`;
}

export const getRootFontSizePx = () => parseFloat(
  getComputedStyle(document.documentElement).fontSize
);