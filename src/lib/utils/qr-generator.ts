import QRCode from "qrcode";

export async function generateQRCode(text: string) {
  try {
    return await QRCode.toDataURL(text);
  } catch (err) {
    console.error(err);
    return null;
  }
}