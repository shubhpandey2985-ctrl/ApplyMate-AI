export default function Hero() {
  return (
    <section className="bg-blue-50 px-6 py-20 md:py-28 text-center">
      <div className="max-w-3xl mx-auto">
        <p className="text-blue-600 font-semibold mb-4">
          YOUR CAREER JOURNEY, SIMPLIFIED
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
          Manage Your Job Applications with AI
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Track applications, stay on top of interviews, and generate
          personalized cover letters — all in one place.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="/dashboard"
            className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700"
          >
            Get Started
          </a>

          <a
            href="/applications"
            className="border border-blue-600 text-blue-600 px-7 py-3 rounded-lg hover:bg-blue-100"
          >
            Explore Applications
          </a>
        </div>
      </div>
    </section>
  )
}