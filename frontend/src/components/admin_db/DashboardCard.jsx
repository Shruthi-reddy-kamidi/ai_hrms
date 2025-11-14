import "./DashboardCard.css";

export default function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
}) {
  return (
    <div className="dashboard-card">
      {/* Icon on top */}
      <div className={`icon-wrapper ${iconBg}`}>{icon}</div>

      {/* Text content */}
      <h3 className="title">{title}</h3>
      <p className="value">{value}</p>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  );
}
