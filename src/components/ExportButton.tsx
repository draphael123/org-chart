import { Employee } from '@/types/employee';
import { downloadCSV } from '@/utils/csvExport';

interface ExportButtonProps {
  employees: Employee[];
  disabled?: boolean;
}

export default function ExportButton({ employees, disabled }: ExportButtonProps) {
  const handleExport = () => {
    if (employees.length === 0) return;
    const timestamp = new Date().toISOString().split('T')[0];
    downloadCSV(employees, `employees-${timestamp}.csv`);
  };

  return (
    <button
      onClick={handleExport}
      disabled={disabled || employees.length === 0}
      className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-600 hover:to-purple-600 focus:outline-none focus:ring-4 focus:ring-indigo-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
    >
      <svg
        className="w-5 h-5"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
          clipRule="evenodd"
        />
      </svg>
      Export CSV
      <span className="text-indigo-200 text-sm">({employees.length})</span>
    </button>
  );
}

