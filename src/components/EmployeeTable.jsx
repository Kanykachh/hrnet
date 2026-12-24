import { getCellText } from '../utils/tableUtils'
import './EmployeeTable.scss'

/**
 * Tableau des employés.
 * @param {Object} props
 * @param {Object[]} props.rows - employés à afficher (chacun avec un id unique)
 * @param {{key: string, title: string, type?: string}[]} props.columns - colonnes, dans l'ordre
 */
function EmployeeTable({ rows, columns }) {
  return (
    <div className="employee-table-wrapper">
      <table className="employee-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} scope="col">
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="employee-table-empty">
                No data available in table
              </td>
            </tr>
          ) : (
            // L'id comme clé : React garde les lignes existantes quand on en ajoute (Issue #2)
            rows.map((row) => (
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
  )
}

export default EmployeeTable
