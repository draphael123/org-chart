import { Employee } from '@/types/employee';

export function generateCSV(employees: Employee[]): string {
  const headers = ['Name', 'Email', 'Team'];
  const csvRows = [headers.join(',')];

  employees.forEach((employee) => {
    const row = [
      `"${employee.name.replace(/"/g, '""')}"`,
      `"${employee.email.replace(/"/g, '""')}"`,
      `"${employee.team.replace(/"/g, '""')}"`,
    ];
    csvRows.push(row.join(','));
  });

  return csvRows.join('\n');
}

export function downloadCSV(employees: Employee[], filename: string = 'employees.csv'): void {
  const csv = generateCSV(employees);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

