import { Employee, EmployeeNode } from '@/types/employee';

export function buildOrgTree(employees: Employee[]): EmployeeNode[] {
  // Create a map of all employees by name
  const employeeMap = new Map<string, EmployeeNode>();
  
  // Initialize all employees as nodes with empty directReports
  employees.forEach((emp) => {
    employeeMap.set(emp.name, {
      ...emp,
      directReports: [],
    });
  });

  // Build the tree by linking reports to their managers
  const rootNodes: EmployeeNode[] = [];

  employees.forEach((emp) => {
    const node = employeeMap.get(emp.name)!;
    
    if (emp.reportsTo && employeeMap.has(emp.reportsTo)) {
      // Add this node to its manager's directReports
      const manager = employeeMap.get(emp.reportsTo)!;
      manager.directReports.push(node);
    } else {
      // No manager or manager not found - this is a root node
      rootNodes.push(node);
    }
  });

  // Sort direct reports alphabetically within each level
  const sortReports = (node: EmployeeNode) => {
    node.directReports.sort((a, b) => a.name.localeCompare(b.name));
    node.directReports.forEach(sortReports);
  };

  rootNodes.forEach(sortReports);
  rootNodes.sort((a, b) => a.name.localeCompare(b.name));

  return rootNodes;
}

export function countDirectReports(node: EmployeeNode): number {
  return node.directReports.length;
}

export function countAllReports(node: EmployeeNode): number {
  let count = node.directReports.length;
  node.directReports.forEach((report) => {
    count += countAllReports(report);
  });
  return count;
}

