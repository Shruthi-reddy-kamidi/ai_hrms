import DashboardCard from '../super_admin_db/DashboardCard'
import { useEffect, useState } from 'react'

export default function Dashboard(){
  const [user, setUser] = useState(null)

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('hrms_user'))
    setUser(userData)
  }, [])

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Welcome back, {user?.name || 'User'}</h1>
        <div className="text-sm text-gray-500">{new Date().toLocaleDateString()}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DashboardCard 
          title="Total Employees" 
          value="128" 
          trend="+12% vs last month"
          trendUp={true}
        />
        <DashboardCard 
          title="Active Today" 
          value="93" 
          trend="72% attendance"
          trendUp={true}
        />
        <DashboardCard 
          title="Payroll Pending" 
          value="$12,450" 
          trend="Due in 5 days"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <h2 className="text-lg font-medium mb-3">Recent Hires</h2>
          <div className="bg-white p-4 rounded-lg shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="pb-2">Name</th>
                  <th className="pb-2">Position</th>
                  <th className="pb-2">Start Date</th>
                  <th className="pb-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr className="hover:bg-gray-50">
                  <td className="py-3">Asha Kumar</td>
                  <td className="py-3">Senior Developer</td>
                  <td className="py-3">2025-08-01</td>
                  <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Active</span></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3">Rahul Mehta</td>
                  <td className="py-3">UI Designer</td>
                  <td className="py-3">2025-07-15</td>
                  <td className="py-3"><span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs">Active</span></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3">Sarah Wilson</td>
                  <td className="py-3">Product Manager</td>
                  <td className="py-3">2025-09-01</td>
                  <td className="py-3"><span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">Onboarding</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-medium mb-3">Upcoming Events</h2>
          <div className="bg-white p-4 rounded-lg shadow space-y-4">
            <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <div className="bg-blue-100 text-blue-800 p-3 rounded-lg text-center min-w-[60px]">
                <div className="text-sm font-medium">SEP</div>
                <div className="text-lg font-bold">15</div>
              </div>
              <div>
                <h3 className="font-medium">Team Meeting</h3>
                <p className="text-sm text-gray-500">10:00 AM - Project Updates</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
              <div className="bg-purple-100 text-purple-800 p-3 rounded-lg text-center min-w-[60px]">
                <div className="text-sm font-medium">SEP</div>
                <div className="text-lg font-bold">20</div>
              </div>
              <div>
                <h3 className="font-medium">Training Session</h3>
                <p className="text-sm text-gray-500">2:00 PM - New HR Policy</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
