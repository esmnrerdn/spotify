// Form doğrulama kuralları. Her kural hata mesajı (string) ya da null döndürür.
// useFormValidation bu kuralları alan bazında çalıştırır.

export type FieldValue = string | boolean | number
export type Rule = (value: FieldValue) => string | null

const asText = (v: FieldValue) => (typeof v === 'string' ? v.trim() : String(v))

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
/** E-posta biçimi doğru mu? (giriş/kayıt adımlarında da kullanılır) */
export function isEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim())
}

/** Kayıt şifre kuralları — spotify.com'daki gibi: 1 harf, 1 rakam veya özel karakter, 10 karakter */
export function passwordChecks(p: string): { t: string; ok: boolean }[] {
  return [
    { t: '1 harf', ok: /[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(p) },
    { t: '1 rakam veya özel karakter (örnek: # ? ! &)', ok: /[0-9#?!&@$%^*._-]/.test(p) },
    { t: '10 karakter', ok: p.length >= 10 },
  ]
}

const required = (message = 'Bu alan zorunludur'): Rule => (v) =>
  (typeof v === 'boolean' ? v : asText(v) !== '') ? null : message

const email = (message = 'Geçerli bir e-posta adresi gir'): Rule => (v) =>
  asText(v) === '' || EMAIL_RE.test(asText(v)) ? null : message

const minLength = (n: number, message?: string): Rule => (v) =>
  asText(v) === '' || asText(v).length >= n ? null : (message ?? `En az ${n} karakter olmalı`)

const maxLength = (n: number, message?: string): Rule => (v) =>
  asText(v).length <= n ? null : (message ?? `En fazla ${n} karakter olabilir`)

const strongPassword = (): Rule => (v) => {
  const s = asText(v)
  if (s === '') return null
  if (s.length < 8) return 'Şifren en az 8 karakter olmalı'
  if (!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(s) || !/\d/.test(s)) return 'Şifren en az bir harf ve bir rakam içermeli'
  return null
}

const sameAs = (getOther: () => FieldValue, message = 'Değerler eşleşmiyor'): Rule => (v) =>
  asText(v) === asText(getOther()) ? null : message

const phoneTR = (message = '5XX XXX XX XX biçiminde bir cep telefonu gir'): Rule => (v) => {
  const digits = asText(v).replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '')
  return asText(v) === '' || /^5\d{9}$/.test(digits) ? null : message
}

const postalCode = (message = 'Posta kodu 5 haneli olmalı'): Rule => (v) =>
  asText(v) === '' || /^\d{5}$/.test(asText(v)) ? null : message

const pattern = (re: RegExp, message: string): Rule => (v) => (asText(v) === '' || re.test(asText(v)) ? null : message)

const minNumber = (min: number, message?: string): Rule => (v) =>
  Number(v) >= min ? null : (message ?? `En az ${min} olmalı`)

// --- Kart doğrulamaları (ödeme simülasyonu) ---
export function luhnValid(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 19) return false
  let sum = 0
  let double = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i])
    if (double) {
      d *= 2
      if (d > 9) d -= 9
    }
    sum += d
    double = !double
  }
  return sum % 10 === 0
}

const cardNumber = (message = 'Kart numarası geçersiz'): Rule => (v) => (luhnValid(asText(v)) ? null : message)

const cardExpiry = (now: Date = new Date()): Rule => (v) => {
  const m = /^(\d{2})\s*\/\s*(\d{2})$/.exec(asText(v))
  if (!m) return 'Son kullanma tarihini AA/YY biçiminde gir'
  const month = Number(m[1])
  const year = 2000 + Number(m[2])
  if (month < 1 || month > 12) return 'Ay 01–12 arasında olmalı'
  const endOfMonth = new Date(year, month, 0, 23, 59, 59)
  return endOfMonth >= now ? null : 'Kartının süresi dolmuş'
}

const cvv = (message = 'Güvenlik kodu 3 haneli olmalı'): Rule => (v) => (/^\d{3}$/.test(asText(v)) ? null : message)

export function detectCardBrand(num: string): 'Visa' | 'Mastercard' | 'Troy' | 'Kart' {
  const d = num.replace(/\D/g, '')
  if (/^4/.test(d)) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard'
  if (/^9792/.test(d)) return 'Troy'
  return 'Kart'
}

export function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

export function formatExpiry(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

// Tek bir nesne olarak dışa açılır: rules.required(), rules.email() …
export const rules = {
  required,
  email,
  minLength,
  maxLength,
  strongPassword,
  sameAs,
  phoneTR,
  postalCode,
  pattern,
  minNumber,
  cardNumber,
  cardExpiry,
  cvv,
}
