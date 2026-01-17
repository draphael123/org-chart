export type TeamType = 'Marketing' | 'Clinical' | 'Other';

export interface Employee {
  name: string;
  email: string;
  team: TeamType;
  reportsTo?: string | null;
}

export interface EmployeeNode extends Employee {
  directReports: EmployeeNode[];
}

export interface GroupedEmployees {
  Marketing: Employee[];
  Clinical: Employee[];
  Other: Employee[];
}

