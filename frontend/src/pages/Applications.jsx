const applications = [
  { company: 'Google', role: 'Software Engineer Intern', date: '20 Dec 2026', status: 'Interview' },
  { company: 'Microsoft', role: 'Frontend Developer', date: '18 Dec 2026', status: 'Applied' },
  { company: 'Amazon', role: 'SDE Intern', date: '15 Dec 2026', status: 'Shortlisted' },
  { company: 'Adobe', role: 'Full Stack Intern', date: '12 Dec 2026', status: 'Rejected' },
]

const statusStyles = {
  Interview: 'bg-purple-100 text-purple-700',
  Applied: 'bg-blue-100 text-blue-700',
  Shortlisted: 'bg-green-100 text-green-700',
  Rejected: 'bg-red-100 text-red-700',
}

export default function Applications() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 md:px-12 py-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">My Applications</h1>
            <p className="text-gray-600 mt-2">Manage and track your job applications.</p>
          </div>
          <button className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700">
            + Add Application
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
          <div className="bg-white p-5 rounded-xl border">Total <h2 className="text-2xl font-bold">24</h2></div>
          <div className="bg-white p-5 rounded-xl border">In Progress <h2 className="text-2xl font-bold">12</h2></div>
          <div className="bg-white p-5 rounded-xl border">Interviews <h2 className="text-2xl font-bold">6</h2></div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 mt-8 overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-gray-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4">Company</th>
                <th className="p-4">Position</th>
                <th className="p-4">Date Applied</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.company} className="border-t border-gray-100">
                  <td className="p-4 font-semibold">{app.company}</td>
                  <td className="p-4">{app.role}</td>
                  <td className="p-4 text-gray-500">{app.date}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[app.status]}`}>
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}