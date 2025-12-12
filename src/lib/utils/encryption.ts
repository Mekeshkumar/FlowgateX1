import * as CryptoJS from "crypto-js";

const SECRET_KEY = process.env.ENCRYPTION_SECRET || "your-secret-key";

export function encrypt(text: string) {
  return CryptoJS.AES.encrypt(text, SECRET_KEY).toString();
}

export function decrypt(ciphertext: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
  return bytes.toString(CryptoJS.enc.Utf8);
}