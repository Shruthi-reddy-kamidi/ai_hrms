export default function DashboardCard({ title, value, subtitle, icon, iconBg }) {
  return (
    <div className="bg-white shadow rounded-xl p-6 flex flex-col items-center 
                    transform transition duration-300 hover:scale-105 hover:shadow-lg">
      {/* Icon on top */}
      <div className={`p-4 rounded-full ${iconBg} mb-4`}>
        {icon}
      </div>

      {/* Text content */}
      <h3 className="text-gray-600 text-sm text-center">{title}</h3>
      <p className="text-3xl font-bold text-gray-900 mt-1 text-center">{value}</p>
      {subtitle && (
        <p className="text-xs text-gray-500 mt-1 text-center">{subtitle}</p>
      )}
    </div>
  );
}
