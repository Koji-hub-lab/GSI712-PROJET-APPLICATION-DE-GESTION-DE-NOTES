import { describe, it, expect } from 'vitest'
import { isEmail, passwordIssues, isStrongPassword } from './validation'

describe('isEmail', () => {
  it('accepte une adresse valide', () => {
    expect(isEmail('uyamdjieu@gmail.com')).toBe(true)
    expect(isEmail('  a.b@estlc.cm ')).toBe(true)
  })
  it('refuse une adresse invalide', () => {
    for (const v of ['', 'abc', 'a@b', 'a@b.', '@x.cm', 'a b@x.cm', null]) expect(isEmail(v)).toBe(false)
  })
})

describe('passwordIssues', () => {
  it('signale un mot de passe trop court', () => { expect(passwordIssues('Ab1')).toContain('au moins 8 caractères') })
  it('exige une lettre et un chiffre', () => {
    expect(passwordIssues('12345678')).toEqual(['au moins une lettre'])
    expect(passwordIssues('abcdefgh')).toEqual(['au moins un chiffre'])
  })
  it('accepte un mot de passe valide', () => {
    expect(passwordIssues('Estlc2026')).toEqual([])
    expect(isStrongPassword('Estlc2026')).toBe(true)
  })
  it('gère une valeur absente', () => { expect(isStrongPassword(undefined)).toBe(false) })
})
