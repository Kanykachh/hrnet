import { Link } from 'react-router'

/**
 * Liste des employés enregistrés.
 */
function EmployeeList() {
  return (
    <main className="container">
      <h1>Current Employees</h1>
      <Link to="/">Home</Link>
    </main>
  )
}

export default EmployeeList
