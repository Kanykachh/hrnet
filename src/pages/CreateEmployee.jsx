import { Link } from 'react-router'

/**
 * Page d'accueil : formulaire de création d'un employé.
 */
function CreateEmployee() {
  return (
    <>
      <header className="title">
        <h1>HRnet</h1>
      </header>
      <main className="container">
        <Link to="/employee-list">View Current Employees</Link>
        <h2>Create Employee</h2>
      </main>
    </>
  )
}

export default CreateEmployee
