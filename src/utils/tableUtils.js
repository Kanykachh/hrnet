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
