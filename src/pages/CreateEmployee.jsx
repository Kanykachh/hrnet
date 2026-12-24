import { useState } from 'react'
import { Link } from 'react-router'
import EmployeeForm from '../components/EmployeeForm'
import TempModal from '../components/TempModal'
import './CreateEmployee.scss'

/**
 * Page d'accueil : formulaire de création d'un employé et confirmation.
 */
function CreateEmployee() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <header className="title">
        <h1>HRnet</h1>
      </header>
      <main className="container">
        <Link to="/employee-list">View Current Employees</Link>
        <h2>Create Employee</h2>
        <EmployeeForm onEmployeeCreated={() => setIsModalOpen(true)} />
      </main>
      <TempModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        Employee Created!
      </TempModal>
    </>
  )
}

export default CreateEmployee
