import { motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'

export default function BookCard({ book, onOpen, onAdd }) {
  return (
    <motion.article className="book-card" layout whileHover={{ y: -7 }} transition={{ duration: .22 }}>
      <button className="cover-button" onClick={() => onOpen(book)} aria-label={`View ${book.title}`}>
        <div className={`book-cover cover-${book.color}`}>
          <img src={book.cover} alt={`${book.title} cover`} onError={e => { e.currentTarget.style.display = 'none' }} />
          <div className="cover-fallback"><span>CYBER<br/>LIBRARY</span><strong>{book.title}</strong><small>{book.author}</small></div>
          <span className="format-chip">{book.format === 'Digital' ? 'E-BOOK' : 'PRINT'}</span>
          <span className="cover-glow" />
        </div>
      </button>
      <div className="book-meta">
        <div className="book-topline"><span>{book.category}</span><span className="rating"><Star size={12} fill="currentColor"/> {book.rating}</span></div>
        <button className="book-title" onClick={() => onOpen(book)}>{book.title}</button>
        <p className="book-author">by {book.author}</p>
        <div className="book-bottom"><strong>${book.price.toFixed(2)}</strong><button className="add-button" onClick={() => onAdd(book)} aria-label={`Add ${book.title} to cart`}><ArrowUpRight size={17}/></button></div>
      </div>
    </motion.article>
  )
}