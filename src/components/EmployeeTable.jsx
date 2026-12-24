import { useMemo, useState } from 'react'
import {
  filterRows,
  getCellText,
  getPageInfo,
  paginateRows,
  sortRows,
} from '../utils/tableUtils'
import './EmployeeTable.scss'

const PAGE_SIZES = [10, 25, 50, 100]

/**
 * Tableau des employés avec recherche, tri par colonne et pagination.
 * @param {Object} props
 * @param {Object[]} props.rows - employés à afficher (chacun avec un id unique)
 * @param {{key: string, title: string, type?: string}[]} props.columns - colonnes, dans l'ordre
 */
function EmployeeTable({ rows, columns }) {
  const [search, setSearch] = useState('')
  // Comme DataTables : tri sur la première colonne au départ
  const [sortKey, setSortKey] = useState(columns[0].key)
  const [sortDirection, setSortDirection] = useState('asc')
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0])
  const [page, setPage] = useState(1)

  // Recalculé seulement si les données, la recherche ou le tri changent
  const sortedRows = useMemo(() => {
    const filteredRows = filterRows(rows, columns, search)
    return sortRows(filteredRows, sortKey, sortDirection)
  }, [rows, columns, search, sortKey, sortDirection])

  const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize))
  const visibleRows = paginateRows(sortedRows, page, pageSize)

  // Après une recherche, un tri ou un changement de taille, on revient à la page 1
  function handleSearchChange(event) {
    setSearch(event.target.value)
    setPage(1)
  }

  function handlePageSizeChange(event) {
    setPageSize(Number(event.target.value))
    setPage(1)
  }

  // Un clic sur la colonne déjà triée inverse l'ordre, sinon tri croissant
  function handleSort(columnKey) {
    if (columnKey === sortKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortKey(columnKey)
      setSortDirection('asc')
    }
    setPage(1)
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
        <div>
          <label htmlFor="employee-page-size">Show</label>{' '}
          <select id="employee-page-size" value={pageSize} onChange={handlePageSizeChange}>
            {PAGE_SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>{' '}
          entries
        </div>
        <div>
          <label htmlFor="employee-search">Search:</label>{' '}
          <input
            type="search"
            id="employee-search"
            value={search}
            onChange={handleSearchChange}
          />
        </div>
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

      <div className="employee-table-footer">
        <p aria-live="polite">{getPageInfo(page, pageSize, sortedRows.length)}</p>
        <nav className="employee-table-pages" aria-label="Pagination">
          <button type="button" onClick={() => setPage(page - 1)} disabled={page === 1}>
            Previous
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
            <button
              type="button"
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              aria-current={pageNumber === page ? 'page' : undefined}
            >
              {pageNumber}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage(page + 1)}
            disabled={page === pageCount}
          >
            Next
          </button>
        </nav>
      </div>
    </div>
  )
}

export default EmployeeTable
