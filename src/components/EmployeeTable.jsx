import { useMemo, useState } from 'react'
import { filterRows, getCellText, sortRows } from '../utils/tableUtils'
import './EmployeeTable.scss'

/**
 * Tableau des employés avec recherche et tri par colonne.
 * @param {Object} props
 * @param {Object[]} props.rows - employés à afficher (chacun avec un id unique)
 * @param {{key: string, title: string, type?: string}[]} props.columns - colonnes, dans l'ordre
 */
function EmployeeTable({ rows, columns }) {
  const [search, setSearch] = useState('')
  // Comme DataTables : tri sur la première colonne au départ
  const [sortKey, setSortKey] = useState(columns[0].key)
  const [sortDirection, setSortDirection] = useState('asc')

  // Recalculé seulement si les données, la recherche ou le tri changent
  const visibleRows = useMemo(() => {
    const filteredRows = filterRows(rows, columns, search)
    return sortRows(filteredRows, sortKey, sortDirection)
  }, [rows, columns, search, sortKey, sortDirection])

  // Un clic sur la colonne déjà triée inverse l'ordre, sinon tri croissant
  function handleSort(columnKey) {
    if (columnKey === sortKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(columnKey)
      setSortDirection('asc')
    }
  }

  function getAriaSort(columnKey) {
    if (columnKey !== sortKey) {
      return 'none'
    }
    return sortDirection === 'asc' ? 'ascending' : 'descending'
  }

  return (
    <div className="employee-table-block">
      <div className="employee-table-controls">
        <label htmlFor="employee-search">Search:</label>
        <input
          type="search"
          id="employee-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="employee-table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" aria-sort={getAriaSort(column.key)}>
                  <button
                    type="button"
                    className="employee-table-sort"
                    onClick={() => handleSort(column.key)}
                  >
                    {column.title}
                    <span className="employee-table-arrow" aria-hidden="true">
                      {column.key === sortKey && (sortDirection === 'asc' ? '▲' : '▼')}
                    </span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="employee-table-empty">
                  {rows.length === 0 ? 'No data available in table' : 'No matching records found'}
                </td>
              </tr>
            ) : (
              // L'id comme clé : React garde les lignes existantes quand on en ajoute (Issue #2)
              visibleRows.map((row) => (
                <tr key={row.id}>
                  {columns.map((column) => (
                    <td key={column.key}>{getCellText(row, column)}</td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeTable
