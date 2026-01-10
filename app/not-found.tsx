import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg">
      <div className="text-center px-4">
        <h2 className="text-4xl font-bold text-text-primary mb-4">
          404
        </h2>
        <p className="text-xl text-text-secondary mb-6">
          Page Not Found
        </p>
        <p className="text-text-muted mb-8">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-gradient-1 rounded-full font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)]"
        >
          Go back home
        </Link>
      </div>
    </div>
  )
}

