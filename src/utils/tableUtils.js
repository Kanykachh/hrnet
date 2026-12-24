import { formatDate } from './dates'

/**
 * Valeur affichée dans une cellule (les dates sont formatées en MM/DD/YYYY).
 * @param {Object} row - un employé
 * @param {{key: string, type?: string}} column
 * @returns {string}
 */
export function getCellText(row, column) {
  const value = row[column.key]
  return column.type === 'date' ? formatDate(value) : value
}

/**
 * Garde les lignes dont au moins une cellule contient le texte cherché
 * (sans tenir compte des majuscules), sur le texte affiché.
 * @param {Object[]} rows
 * @param {Object[]} columns
 * @param {string} search
 * @returns {Object[]}
 */
export function filterRows(rows, columns, search) {
  const query = search.trim().toLowerCase()
  if (!query) {
    return rows
  }
  return rows.filter((row) =>
    columns.some((column) => getCellText(row, column).toLowerCase().includes(query)),
  )
}

/**
 * Trie une copie des lignes sur une colonne. Les dates sont rangées au format
 * AAAA-MM-JJ : l'ordre alphabétique est donc aussi l'ordre chronologique.
 * @param {Object[]} rows
 * @param {string} sortKey - clé de la colonne
 * @param {'asc'|'desc'} direction
 * @returns {Object[]}
 */
export function sortRows(rows, sortKey, direction) {
  const order = direction === 'asc' ? 1 : -1
  // sort modifie le tableau : on trie une copie pour ne pas toucher au store
  return [...rows].sort(
    (a, b) => order * a[sortKey].localeCompare(b[sortKey], 'en', { sensitivity: 'base' }),
  )
}

/**
 * Découpe les lignes pour n'afficher qu'une page.
 * @param {Object[]} rows
 * @param {number} page - numéro de page, à partir de 1
 * @param {number} pageSize - nombre de lignes par page
 * @returns {Object[]}
 */
export function paginateRows(rows, page, pageSize) {
  const start = (page - 1) * pageSize
  return rows.slice(start, start + pageSize)
}

/**
 * Texte d'information sous le tableau, comme DataTables.
 * @param {number} page
 * @param {number} pageSize
 * @param {number} totalRows - nombre de lignes après la recherche
 * @returns {string} par exemple "Showing 11 to 20 of 30 entries"
 */
export function getPageInfo(page, pageSize, totalRows) {
  if (totalRows === 0) {
    return 'Showing 0 to 0 of 0 entries'
  }
  const first = (page - 1) * pageSize + 1
  const last = Math.min(page * pageSize, totalRows)
  return `Showing ${first} to ${last} of ${totalRows} entries`
}
