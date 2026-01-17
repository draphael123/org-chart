import { Employee } from '@/types/employee';

interface EmployeeCardProps {
  employee: Employee;
}

const teamColors = {
  Marketing: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-500',
    accent: 'text-blue-600',
    icon: 'bg-blue-100',
  },
  Clinical: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    badge: 'bg-emerald-500',
    accent: 'text-emerald-600',
    icon: 'bg-emerald-100',
  },
  Other: {
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    badge: 'bg-slate-500',
    accent: 'text-slate-600',
    icon: 'bg-slate-100',
  },
};

export default function EmployeeCard({ employee }: EmployeeCardProps) {
  const colors = teamColors[employee.team];
  const initials = employee.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={`${colors.bg} ${colors.border} border-2 rounded-2xl p-5 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] hover:-translate-y-1`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`${colors.icon} ${colors.accent} w-14 h-14 rounded-xl flex items-center justify-center font-bold text-lg shrink-0`}
        >
          {initials}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-lg truncate">
            {employee.name}
          </h3>
          <a
            href={`mailto:${employee.email}`}
            className={`${colors.accent} text-sm hover:underline truncate block`}
          >
            {employee.email}
          </a>
          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <span
              className={`${colors.badge} text-white text-xs font-medium px-3 py-1 rounded-full`}
            >
              {employee.team}
            </span>
            {employee.reportsTo && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                </svg>
                {employee.reportsTo}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

