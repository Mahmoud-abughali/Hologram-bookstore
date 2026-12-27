import { X, ShoppingBag, Star, BookOpen } from 'lucide-react'

export default function BookModal({ book, onClose, onAdd }) {
  if (!book) return null
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <section className="book-modal" onMouseDown={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={18}/></button>
      <div className={`modal-cover cover-${book.color}`}>
        <img src={book.cover} alt={book.title} onError={e => { e.currentTarget.style.display = 'none' }}/>
        <div className="cover-fallback"><span>CYBER LIBRARY</span><strong>{book.title}</strong><small>{book.author}</small></div>
      </div>
      <div className="modal-info">
        <span className="eyebrow">{book.category} / {book.format}</span>
        <h2>{book.title}</h2><p className="book-author">by {book.author}</p>
        <div className="modal-rating"><Star size={15} fill="currentColor"/> {book.rating} <span>Reader rating</span></div>
        <p className="modal-description">{book.description}</p>
        <div className="format-note"><BookOpen size={16}/>{book.format === 'Digital' ? 'Instant digital access after checkout' : 'Physical edition · Shipping details at checkout'}</div>
        <div className="modal-buy"><strong>${book.price.toFixed(2)}</strong><button className="primary-button" onClick={() => { onAdd(book); onClose() }}><ShoppingBag size={16}/> Add to cart</button></div>
      </div>
    </section>
  </div>
}