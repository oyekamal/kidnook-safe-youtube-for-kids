import { describe, expect, it } from 'vitest'
import { createPinRecord, hashPin, isValidPin, newSalt, verifyPin } from './pin'

describe('pin', () => {
  it('accepts exactly four digits', () => {
    expect(isValidPin('0123')).toBe(true)
    for (const bad of ['123', '12345', 'abcd', '12 4', '']) expect(isValidPin(bad)).toBe(false)
  })

  it('hashes to SHA-256 of "salt:pin" (known vector from sha256sum)', async () => {
    // sha256("salt:1234")
    expect(await hashPin('1234', 'salt')).toBe('35c56314f89066056408d6d269daf9e69217b9953215f286eec86cec3076271a')
  })

  it('verifies the right PIN and rejects a wrong one', async () => {
    const rec = await createPinRecord('4821')
    expect(await verifyPin('4821', rec)).toBe(true)
    expect(await verifyPin('4822', rec)).toBe(false)
    expect(await verifyPin('48', rec)).toBe(false)
  })

  it('uses a different salt each time so equal PINs hash differently', async () => {
    const a = await createPinRecord('1111')
    const b = await createPinRecord('1111')
    expect(a.salt).not.toBe(b.salt)
    expect(a.hash).not.toBe(b.hash)
    expect(newSalt()).toHaveLength(32)
  })

  it('does not store the PIN itself', async () => {
    const rec = await createPinRecord('9876')
    expect(JSON.stringify(rec)).not.toContain('9876')
  })

  it('refuses to create a record from a bad PIN', async () => {
    await expect(createPinRecord('12')).rejects.toThrow()
  })
})
