import { Link } from 'react-router-dom'

export default function Breadcrumb({ current }) {
  return (
    <nav className="max-w-7xl mx-auto px-6 pt-6 text-sm text-text-muted">
      <Link to="/" className="hover:text-primary transition-colors">
        Beranda
      </Link>
      <span className="mx-2">&gt;</span>
      <span className="font-medium text-primary">{current}</span>
    </nav>
  )
}
