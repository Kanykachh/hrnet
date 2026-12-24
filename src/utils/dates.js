/**
 * Date du jour au format AAAA-MM-JJ, dans le fuseau de l'utilisateur.
 * (toISOString donnerait la date en UTC, parfois celle de la veille ou du lendemain)
 * @returns {string}
 */
export function getTodayIso() {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${today.getFullYear()}-${month}-${day}`
}

/**
 * Passe une date AAAA-MM-JJ au format affiché par l'ancienne app, MM/DD/YYYY.
 * On découpe la chaîne sans passer par new Date, pour éviter tout décalage de fuseau.
 * @param {string} isoDate
 * @returns {string}
 */
export function formatDate(isoDate) {
  if (!isoDate) {
    return ''
  }
  const [year, month, day] = isoDate.split('-')
  return `${month}/${day}/${year}`
}
