import { Link } from 'react-router'
import EmployeeForm from '../components/EmployeeForm'

/**
 * Page d'accueil : formulaire de création d'un employé.
 */
function CreateEmployee() {
  // La confirmation (modale) sera ajoutée à l'étape suivante
  function handleEmployeeCreated() {}

  return (
    <>
      <header className="title">
        <h1>HRnet</h1>
      </header>
      <main className="container">
        <Link to="/employee-list">View Current Employees</Link>
        <h2>Create Employee</h2>
        <EmployeeForm onEmployeeCreated={handleEmployeeCreated} />
      </main>
    </>
  )
}

export default CreateEmployee
