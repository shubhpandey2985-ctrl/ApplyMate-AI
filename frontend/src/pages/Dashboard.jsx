export default function Dashboard() {
  const stats = [
    { title: 'Total Applications', value: '24', icon: '📁' },
    { title: 'Interviews', value: '06', icon: '🎯' },
    { title: 'Offers Received', value: '03', icon: '🏆' },
    { title: 'Pending', value: '12', icon: '⏳' },
  ]

  return (
    <main className="min-h-screen bg-gray-50 px-6 md:px-12 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Your career application overview.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {stats.map((stat) => (
            <div key={stat.title} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="text-2xl">{stat.icon}</div>
              <p className="text-gray-500 mt-4">{stat.title}</p>
              <h2 className="text-3xl font-bold mt-1">{stat.value}</h2>
            </div>
          ))}
        </div>

        <section className="bg-white border border-gray-200 rounded-xl p-6 mt-10">
          <h2 className="text-xl font-bold">Recent Activity</h2>
          <div className="overflow-x-auto mt-5">
            <table className="w-full text-left min-w-[500px]">
              <thead className="bg-gray-50 text-gray-500 text-sm">
                <tr>
                  <th className="p-3">Company</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Google', 'Software Engineer', 'Interview'],
                  ['Microsoft', 'Frontend Developer', 'Applied'],
                  ['Amazon', 'SDE Intern', 'Shortlisted'],
                ].map((item) => (
                  <tr key={item[0]} className="border-t border-gray-100">
                    <td className="p-3 font-medium">{item[0]}</td>
                    <td className="p-3">{item[1]}</td>
                    <td className="p-3 text-blue-600">{item[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}