'use client';

import { useState, useMemo } from 'react';
import { Employee, TeamType } from '@/types/employee';
import SearchBar from '@/components/SearchBar';
import FilterDropdown from '@/components/FilterDropdown';
import ExportButton from '@/components/ExportButton';
import TeamSection from '@/components/TeamSection';
import ViewToggle from '@/components/ViewToggle';
import OrgChart from '@/components/OrgChart';
import employeesData from '@/data/employees.json';

type FilterOption = 'All' | TeamType;
type ViewMode = 'cards' | 'orgchart';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [teamFilter, setTeamFilter] = useState<FilterOption>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('cards');

  const employees = employeesData as Employee[];

  // Filter employees based on search and team filter
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch =
        searchQuery === '' ||
        employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTeam =
        teamFilter === 'All' || employee.team === teamFilter;

      return matchesSearch && matchesTeam;
    });
  }, [employees, searchQuery, teamFilter]);

  // Group filtered employees by team
  const groupedEmployees = useMemo(() => {
    return {
      Marketing: filteredEmployees.filter((e) => e.team === 'Marketing'),
      Clinical: filteredEmployees.filter((e) => e.team === 'Clinical'),
      Other: filteredEmployees.filter((e) => e.team === 'Other'),
    };
  }, [filteredEmployees]);

  const totalCount = employees.length;
  const filteredCount = filteredEmployees.length;

  return (
    <main className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 bg-clip-text text-transparent mb-3">
              Organization Chart
            </h1>
            <p className="text-gray-500 text-lg">
              Browse and search through our team directory
            </p>
          </div>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-xl px-5 py-3 shadow-sm border border-gray-100">
              <span className="text-gray-500 text-sm">Total Employees</span>
              <span className="ml-2 text-2xl font-bold text-gray-900">{totalCount}</span>
            </div>
            <div className="bg-blue-50 rounded-xl px-5 py-3 border border-blue-100">
              <span className="text-blue-600 text-sm">Marketing</span>
              <span className="ml-2 text-2xl font-bold text-blue-700">
                {employees.filter((e) => e.team === 'Marketing').length}
              </span>
            </div>
            <div className="bg-emerald-50 rounded-xl px-5 py-3 border border-emerald-100">
              <span className="text-emerald-600 text-sm">Clinical</span>
              <span className="ml-2 text-2xl font-bold text-emerald-700">
                {employees.filter((e) => e.team === 'Clinical').length}
              </span>
            </div>
            <div className="bg-slate-50 rounded-xl px-5 py-3 border border-slate-200">
              <span className="text-slate-600 text-sm">Other</span>
              <span className="ml-2 text-2xl font-bold text-slate-700">
                {employees.filter((e) => e.team === 'Other').length}
              </span>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <div className="flex-1">
                  <SearchBar value={searchQuery} onChange={setSearchQuery} />
                </div>
                <div className="w-full sm:w-48">
                  <FilterDropdown value={teamFilter} onChange={setTeamFilter} />
                </div>
                <ExportButton employees={filteredEmployees} />
              </div>
              <div className="flex items-center justify-between">
                <ViewToggle value={viewMode} onChange={setViewMode} />
                {(searchQuery || teamFilter !== 'All') && (
                  <div className="text-sm text-gray-500">
                    Showing {filteredCount} of {totalCount} employees
                    {searchQuery && (
                      <span className="ml-1">
                        matching &quot;{searchQuery}&quot;
                      </span>
                    )}
                    {teamFilter !== 'All' && (
                      <span className="ml-1">in {teamFilter}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Content based on view mode */}
        <div>
          {filteredEmployees.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No employees found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : viewMode === 'cards' ? (
            <>
              {teamFilter === 'All' ? (
                <>
                  <TeamSection team="Marketing" employees={groupedEmployees.Marketing} />
                  <TeamSection team="Clinical" employees={groupedEmployees.Clinical} />
                  <TeamSection team="Other" employees={groupedEmployees.Other} />
                </>
              ) : (
                <TeamSection team={teamFilter} employees={filteredEmployees} />
              )}
            </>
          ) : (
            <OrgChart employees={filteredEmployees} searchQuery={searchQuery} />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400 text-sm">
          <p>Organization Chart • {new Date().getFullYear()}</p>
        </footer>
      </div>
    </main>
  );
}
