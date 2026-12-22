// Yanıt biçimi, hata sınıfı ve query parametresi yardımcıları.
import type { Request, Response } from 'express'
import type { ApiErrorCode, ApiFailure, ApiSuccess } from '../../types'

export class HttpError extends Error {
  constructor(
    public status: number,
    public code: ApiErrorCode,
    message: string,
  ) {
    super(message)
  }
}

export const notFound = (what: string) => new HttpError(404, 'NOT_FOUND', `${what} bulunamadı`)
export const badParam = (name: string, hint: string) => new HttpError(400, 'INVALID_PARAM', `Geçersiz parametre “${name}”: ${hint}`)

// Veri içindeki "/img/..." yollarını tam adrese çevirir (ör. http://localhost:3001/img/...)
function absolutize(value: unknown, base: string): unknown {
  if (typeof value === 'string') return value.startsWith('/img/') ? base + value : value
  if (Array.isArray(value)) return value.map((v) => absolutize(v, base))
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) out[k] = absolutize(v, base)
    return out
  }
  return value
}

export function send<T>(req: Request, res: Response, data: T): void {
  const base = `${req.protocol}://${req.get('host') ?? 'localhost:3001'}`
  const body: ApiSuccess<T> = { success: true, data: absolutize(data, base) as T }
  res.json(body)
}

export function sendError(res: Response, err: HttpError): void {
  const body: ApiFailure = { success: false, error: { code: err.code, message: err.message } }
  res.status(err.status).json(body)
}

// --- Query yardımcıları (Express 5: değerler string | string[] | undefined) ---
function raw(req: Request, name: string): string | undefined {
  const v = req.query[name]
  if (Array.isArray(v)) return typeof v[0] === 'string' ? v[0] : undefined
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : undefined
}

export function qStr(req: Request, name: string, maxLength = 100): string | undefined {
  const v = raw(req, name)
  if (v !== undefined && v.length > maxLength) throw badParam(name, `en fazla ${maxLength} karakter olmalı`)
  return v
}

export function qList(req: Request, name: string): string[] {
  const v = raw(req, name)
  return v ? v.split(',').map((s) => s.trim()).filter(Boolean) : []
}

export function qInt(req: Request, name: string, opts: { def: number; min: number; max: number }): number {
  const v = raw(req, name)
  if (v === undefined) return opts.def
  const n = Number(v)
  if (!Number.isInteger(n) || n < opts.min || n > opts.max) throw badParam(name, `${opts.min}–${opts.max} arasında tam sayı olmalı`)
  return n
}

export function qNum(req: Request, name: string): number | undefined {
  const v = raw(req, name)
  if (v === undefined) return undefined
  const n = Number(v)
  if (!Number.isFinite(n) || n < 0) throw badParam(name, 'sıfır veya pozitif bir sayı olmalı')
  return n
}

export function qBool(req: Request, name: string): boolean {
  const v = raw(req, name)
  return v === '1' || v === 'true'
}

export function qEnum<T extends string>(req: Request, name: string, allowed: readonly T[], def: T): T {
  const v = raw(req, name)
  if (v === undefined) return def
  if (!(allowed as readonly string[]).includes(v)) throw badParam(name, `şunlardan biri olmalı: ${allowed.join(', ')}`)
  return v as T
}
