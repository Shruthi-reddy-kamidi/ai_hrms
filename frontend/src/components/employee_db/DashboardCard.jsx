export default function DashboardCard({title, value, trend, trendUp}){
  return (
    <div className="bg-white p-5 rounded-lg shadow hover:shadow-lg transition border-l-4 border-primary">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      {trend && (
        <div className={`text-sm mt-2 flex items-center gap-1 ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
          {trendUp ? '↑' : '↓'} {trend}
        </div>
      )}
    </div>
  )
}
