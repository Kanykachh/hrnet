import { Link } from 'react-router'

/**
 * Page affichée pour une adresse inconnue.
 */
function NotFound() {
  return (
    <main className="container">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to Create Employee</Link>
    </main>
  )
}

export default NotFound
