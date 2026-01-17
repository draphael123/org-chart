'use client';

import { useState } from 'react';
import { EmployeeNode, TeamType } from '@/types/employee';
import { countAllReports } from '@/utils/orgTree';

interface OrgTreeNodeProps {
  node: EmployeeNode;
  level?: number;
  searchQuery?: string;
}

const teamColors: Record<TeamType, { bg: string; border: string; badge: string; accent: string }> = {
  Marketing: {
    bg: 'bg-blue-50',
    border: 'border-blue-300',
    badge: 'bg-blue-500',
    accent: 'text-blue-600',
  },
  Clinical: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-300',
    badge: 'bg-emerald-500',
    accent: 'text-emerald-600',
  },
  Other: {
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    badge: 'bg-slate-500',
    accent: 'text-slate-600',
  },
};

export default function OrgTreeNode({ node, level = 0, searchQuery = '' }: OrgTreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(level < 2);
  const hasReports = node.directReports.length > 0;
  const totalReports = countAllReports(node);
  const colors = teamColors[node.team];

  const initials = node.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const isHighlighted =
    searchQuery &&
    (node.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.email.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="relative">
      {/* Connector line */}
      {level > 0 && (
        <div className="absolute left-0 top-0 w-6 h-8 border-l-2 border-b-2 border-gray-300 rounded-bl-lg -translate-x-6" />
      )}

      {/* Node card */}
      <div
        className={`${colors.bg} ${colors.border} border-2 rounded-xl p-3 mb-2 transition-all duration-200 ${
          isHighlighted ? 'ring-2 ring-yellow-400 ring-offset-2' : ''
        } ${hasReports ? 'cursor-pointer hover:shadow-md' : ''}`}
        onClick={() => hasReports && setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          {/* Expand/collapse button */}
          {hasReports && (
            <button
              className="w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 text-sm font-bold transition-transform duration-200"
              style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}
            >
              ▶
            </button>
          )}

          {/* Avatar */}
          <div
            className={`w-10 h-10 rounded-lg ${colors.badge} text-white flex items-center justify-center font-semibold text-sm shrink-0`}
          >
            {initials}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900 truncate">{node.name}</span>
              <span
                className={`${colors.badge} text-white text-xs px-2 py-0.5 rounded-full`}
              >
                {node.team}
              </span>
            </div>
            <a
              href={`mailto:${node.email}`}
              className={`${colors.accent} text-sm hover:underline truncate block`}
              onClick={(e) => e.stopPropagation()}
            >
              {node.email}
            </a>
          </div>

          {/* Report count badge */}
          {hasReports && (
            <div className="text-right">
              <div className="text-sm font-semibold text-gray-700">
                {node.directReports.length} direct
              </div>
              {totalReports > node.directReports.length && (
                <div className="text-xs text-gray-500">{totalReports} total</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Children */}
      {hasReports && isExpanded && (
        <div className="ml-10 pl-6 border-l-2 border-gray-200">
          {node.directReports.map((child) => (
            <OrgTreeNode
              key={child.email}
              node={child}
              level={level + 1}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </div>
  );
}

