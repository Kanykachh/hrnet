/**
 * Modale provisoire de confirmation. Elle sera remplacée par le composant
 * publié sur npm (dépôt séparé).
 * @param {Object} props
 * @param {boolean} props.isOpen - affiche ou non la modale
 * @param {() => void} props.onClose - ferme la modale
 * @param {import('react').ReactNode} props.children - contenu
 */
function TempModal({ isOpen, onClose, children }) {
  if (!isOpen) {
    return null
  }
  return (
    <div className="temp-modal-overlay">
      <div className="temp-modal" role="dialog" aria-modal="true">
        {children}
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

export default TempModal
