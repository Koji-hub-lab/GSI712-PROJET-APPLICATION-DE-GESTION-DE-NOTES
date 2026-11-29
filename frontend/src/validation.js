// Règles de validation partagées par les formulaires de comptes.
export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || '').trim())

// Retourne la liste des règles non respectées (liste vide si le mot de passe est valide).
export function passwordIssues(password) {
  const p = String(password || '')
  const issues = []
  if (p.length < 8) issues.push('au moins 8 caractères')
  if (!/[A-Za-z]/.test(p)) issues.push('au moins une lettre')
  if (!/\d/.test(p)) issues.push('au moins un chiffre')
  return issues
}

export const isStrongPassword = (password) => passwordIssues(password).length === 0
