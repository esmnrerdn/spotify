import { describe, expect, it } from 'vitest'
import { detectCardBrand, formatCardNumber, formatExpiry, isEmail, luhnValid, passwordChecks, rules } from '../utils/validators'

describe('isEmail', () => {
  it('geçerli adresleri kabul eder', () => {
    expect(isEmail('test@ornek.com')).toBe(true)
    expect(isEmail('  ad.soyad@uni.edu.tr ')).toBe(true)
  })
  it('hatalı adresleri reddeder', () => {
    expect(isEmail('test@ornek')).toBe(false)
    expect(isEmail('test ornek.com')).toBe(false)
    expect(isEmail('')).toBe(false)
  })
})

describe('passwordChecks (kayıt şifresi)', () => {
  it('üç kuralı da sağlayan şifre geçer', () => {
    expect(passwordChecks('deneme12345!').every((c) => c.ok)).toBe(true)
  })
  it('kısa ve rakamsız şifre iki kuraldan kalır', () => {
    const failed = passwordChecks('abc').filter((c) => !c.ok)
    expect(failed).toHaveLength(2)
  })
})

describe('kart yardımcıları', () => {
  it('Luhn algoritması test kartını kabul eder, tek hane değişince reddeder', () => {
    expect(luhnValid('4242 4242 4242 4242')).toBe(true)
    expect(luhnValid('4242 4242 4242 4241')).toBe(false)
    expect(luhnValid('1234')).toBe(false)
  })
  it('kart markasını ilk hanelerden bulur', () => {
    expect(detectCardBrand('4242')).toBe('Visa')
    expect(detectCardBrand('5555 5555')).toBe('Mastercard')
    expect(detectCardBrand('9792 0000')).toBe('Troy')
    expect(detectCardBrand('3700')).toBe('Kart')
  })
  it('kart numarasını 4lü gruplar ve 16 haneyle sınırlar', () => {
    expect(formatCardNumber('42424242424242429999')).toBe('4242 4242 4242 4242')
  })
  it('son kullanma tarihini AA/YY yapar', () => {
    expect(formatExpiry('1229')).toBe('12/29')
    expect(formatExpiry('1')).toBe('1')
  })
})

describe('form kuralları', () => {
  it('required boş metni ve işaretlenmemiş kutuyu yakalar', () => {
    expect(rules.required()('  ')).toBe('Bu alan zorunludur')
    expect(rules.required()(false)).toBe('Bu alan zorunludur')
    expect(rules.required()('dolu')).toBeNull()
  })
  it('phoneTR farklı yazımlardaki cep numaralarını kabul eder', () => {
    const rule = rules.phoneTR()
    expect(rule('0532 123 45 67')).toBeNull()
    expect(rule('+90 532 123 45 67')).toBeNull()
    expect(rule('0212 123 45 67')).not.toBeNull()
  })
  it('postalCode 5 hane ister', () => {
    expect(rules.postalCode()('35100')).toBeNull()
    expect(rules.postalCode()('3510')).not.toBeNull()
  })
  it('cardExpiry geçmiş tarihi ve hatalı ayı reddeder', () => {
    const now = new Date(2026, 11, 22)
    expect(rules.cardExpiry(now)('12/29')).toBeNull()
    expect(rules.cardExpiry(now)('11/26')).toBe('Kartının süresi dolmuş')
    expect(rules.cardExpiry(now)('13/29')).toBe('Ay 01–12 arasında olmalı')
    expect(rules.cardExpiry(now)('1229')).toBe('Son kullanma tarihini AA/YY biçiminde gir')
  })
  it('sameAs iki alanın eşleşmesini denetler', () => {
    expect(rules.sameAs(() => 'sifre123')('sifre123')).toBeNull()
    expect(rules.sameAs(() => 'sifre123')('baska')).toBe('Değerler eşleşmiyor')
  })
})
