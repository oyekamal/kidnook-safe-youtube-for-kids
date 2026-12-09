/** PIN storage: salted SHA-256, hex encoded. Good enough to keep a child out; not a vault. */

export interface PinRecord {
  salt: string
  hash: string
}

const enc = new TextEncoder()

function toHex(bytes: ArrayBuffer | Uint8Array): string {
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function isValidPin(pin: string): boolean {
  return /^\d{4}$/.test(pin)
}

export function newSalt(): string {
  return toHex(crypto.getRandomValues(new Uint8Array(16)))
}

export async function hashPin(pin: string, salt: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', enc.encode(`${salt}:${pin}`))
  return toHex(digest)
}

export async function createPinRecord(pin: string, salt = newSalt()): Promise<PinRecord> {
  if (!isValidPin(pin)) throw new Error('PIN must be 4 digits')
  return { salt, hash: await hashPin(pin, salt) }
}

export async function verifyPin(pin: string, record: PinRecord): Promise<boolean> {
  if (!isValidPin(pin)) return false
  const candidate = await hashPin(pin, record.salt)
  if (candidate.length !== record.hash.length) return false
  let diff = 0
  for (let i = 0; i < candidate.length; i++) diff |= candidate.charCodeAt(i) ^ record.hash.charCodeAt(i)
  return diff === 0
}
