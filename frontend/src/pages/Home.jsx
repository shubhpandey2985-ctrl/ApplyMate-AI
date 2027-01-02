import Hero from '../components/Hero'
import Card from '../components/Card'

export default function Home() {
  return (
    <>
      <Hero />

      <section className="px-6 md:px-12 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything You Need to Stay Ahead
            </h2>
            <p className="text-gray-600 mt-3">
              Organize your career journey with powerful tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card
              icon="📊"
              title="Application Tracking"
              description="Track every job application and monitor its progress from applied to selected."
              link="/applications"
            />

            <Card
              icon="🤖"
              title="AI Cover Letters"
              description="Generate personalized cover letters tailored to your skills and target roles."
              link="/dashboard"
            />

            <Card
              icon="📅"
              title="Interview Management"
              description="Keep track of upcoming interviews, deadlines, and important career milestones."
              link="/dashboard"
            />
          </div>
        </div>
      </section>
    </>
  )
}