import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-6xl font-extrabold mb-4">404</h1>
      <p className="text-xl mb-6">Oops! The page you're looking for does not exist.</p>
      <Link
        to="/"
        className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition"
      >
        Go Home
      </Link>
    </div>
  )
}
