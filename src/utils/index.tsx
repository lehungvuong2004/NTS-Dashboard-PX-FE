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

export const decodeJWT = (accessToken: string) => {
  if (accessToken) {
    // Kiểm tra xem accessToken có giá trị hay không
    const base64Url = accessToken.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        })
        .join('')
    );

    const parsedPayload = JSON.parse(jsonPayload);
    // console.log(parsedPayload); // Hiển thị kết quả giải mã JWT trong console log
    return parsedPayload;
  } else {
    console.error('No accessToken available'); // Xử lý lỗi khi không có accessToken
    return null;
  }
}