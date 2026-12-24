import { Routes, Route } from 'react-router'
import CreateEmployee from './pages/CreateEmployee'
import EmployeeList from './pages/EmployeeList'
import NotFound from './pages/NotFound'

/**
 * Routes de l'application : création d'un employé et liste des employés.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<CreateEmployee />} />
      <Route path="/employee-list" element={<EmployeeList />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
