import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-600">ApplyMate AI</h1>
          <h2 className="text-2xl font-bold mt-6">Welcome Back</h2>
          <p className="text-gray-500 mt-2">Sign in to manage your career journey.</p>
        </div>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <input type="email" placeholder="you@example.com" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Password</label>
            <input type="password" placeholder="Enter your password" className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            Sign In
          </button>
        </form>

        <p className="text-center text-gray-500 mt-6 text-sm">
          Don't have an account? <Link to="/login" className="text-blue-600 font-semibold">Sign up</Link>
        </p>
      </div>
    </main>
  )
}