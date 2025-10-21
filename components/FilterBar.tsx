import React from 'react';
import { WorkflowRunStatus } from '../types';
import { MagnifyingGlassIcon } from './icons/MagnifyingGlassIcon';

interface FilterBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  statusFilter: WorkflowRunStatus | 'all';
  setStatusFilter: (status: WorkflowRunStatus | 'all') => void;
}

// FIX: Use enum members instead of string literals to satisfy the WorkflowRunStatus type.
const statusOptions: (WorkflowRunStatus | 'all')[] = ['all', WorkflowRunStatus.Success, WorkflowRunStatus.Failure, WorkflowRunStatus.InProgress, WorkflowRunStatus.Queued, WorkflowRunStatus.Cancelled];

export const FilterBar: React.FC<FilterBarProps> = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) => {
  return (
    <div className="p-4 bg-gray-800 border-b border-gray-700 flex items-center space-x-4">
      <div className="relative flex-grow">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name, commit, or user..."
          className="w-full bg-gray-700 text-gray-200 border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>
      <div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as WorkflowRunStatus | 'all')}
          className="bg-gray-700 text-gray-200 border border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {statusOptions.map(status => (
            <option key={status} value={status} className="capitalize">
              {status.replace('_', ' ')}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};