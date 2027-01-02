import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-5 bg-white border-b border-gray-200">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        ApplyMate AI
      </Link>

      <div className="hidden md:flex items-center gap-8 text-gray-600">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/applications">Applications</Link>
      </div>

      <Link
        to="/login"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        Login
      </Link>
    </nav>
  )
}