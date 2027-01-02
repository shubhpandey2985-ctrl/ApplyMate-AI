export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-8 text-center">
      <h2 className="text-xl font-bold text-white">ApplyMate AI</h2>

      <p className="mt-2 text-sm">
        Making your job application journey smarter and easier.
      </p>

      <p className="mt-5 text-xs text-gray-500">
        © {new Date().getFullYear()} ApplyMate AI. All rights reserved.
      </p>
    </footer>
  )
}
