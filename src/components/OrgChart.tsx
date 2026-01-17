'use client';

import { useMemo } from 'react';
import { Employee } from '@/types/employee';
import { buildOrgTree } from '@/utils/orgTree';
import OrgTreeNode from './OrgTreeNode';

interface OrgChartProps {
  employees: Employee[];
  searchQuery?: string;
}

export default function OrgChart({ employees, searchQuery = '' }: OrgChartProps) {
  const orgTree = useMemo(() => buildOrgTree(employees), [employees]);

  // Separate into those with hierarchy and those without managers
  const rootsWithReports = orgTree.filter((node) => node.directReports.length > 0);
  const standaloneRoots = orgTree.filter((node) => node.directReports.length === 0);

  return (
    <div className="space-y-8">
      {/* Main hierarchy */}
      {rootsWithReports.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">🏛️</span>
            Organization Hierarchy
          </h2>
          <div className="space-y-4">
            {rootsWithReports.map((node) => (
              <OrgTreeNode key={node.email} node={node} searchQuery={searchQuery} />
            ))}
          </div>
        </section>
      )}

      {/* Standalone employees (no reports and no manager in system) */}
      {standaloneRoots.length > 0 && (
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="text-2xl">👤</span>
            Individual Contributors
            <span className="text-sm font-normal text-gray-500">
              ({standaloneRoots.length} employees)
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {standaloneRoots.map((node) => (
              <OrgTreeNode key={node.email} node={node} searchQuery={searchQuery} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

