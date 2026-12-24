import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import EmployeeTable from '../components/EmployeeTable'
import { EMPLOYEE_COLUMNS } from '../data/columns'
import { selectEmployees } from '../store/employeesSlice'
import './EmployeeList.scss'

/**
 * Liste des employés enregistrés.
 */
function EmployeeList() {
  const employees = useSelector(selectEmployees)

  return (
    <main className="container employee-list">
      <h1>Current Employees</h1>
      <EmployeeTable rows={employees} columns={EMPLOYEE_COLUMNS} />
      <Link to="/">Home</Link>
    </main>
  )
}

export default EmployeeList
