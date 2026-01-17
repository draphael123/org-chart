import { Employee, TeamType } from '@/types/employee';
import EmployeeCard from './EmployeeCard';

interface TeamSectionProps {
  team: TeamType;
  employees: Employee[];
}

const teamConfig = {
  Marketing: {
    title: 'Marketing Team',
    gradient: 'from-blue-500 to-blue-600',
    icon: '📢',
  },
  Clinical: {
    title: 'Clinical Team',
    gradient: 'from-emerald-500 to-emerald-600',
    icon: '🏥',
  },
  Other: {
    title: 'Other Teams',
    gradient: 'from-slate-500 to-slate-600',
    icon: '👥',
  },
};

export default function TeamSection({ team, employees }: TeamSectionProps) {
  const config = teamConfig[team];

  if (employees.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">{config.icon}</span>
        <div>
          <h2
            className={`text-2xl font-bold bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}
          >
            {config.title}
          </h2>
          <p className="text-gray-500 text-sm">
            {employees.length} {employees.length === 1 ? 'member' : 'members'}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {employees.map((employee, index) => (
          <EmployeeCard key={`${employee.email}-${index}`} employee={employee} />
        ))}
      </div>
    </section>
  );
}

