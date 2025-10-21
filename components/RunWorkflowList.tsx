
import React, { useState } from 'react';
import type { Workflow } from '../types';
import { PlayIcon } from './icons/PlayIcon';

interface RunWorkflowListProps {
  workflows: Workflow[];
  onRunWorkflow: (workflowId: number) => void;
}

export const RunWorkflowList: React.FC<RunWorkflowListProps> = ({ workflows, onRunWorkflow }) => {
  const [runningId, setRunningId] = useState<number | null>(null);

  const handleRun = async (workflowId: number) => {
    setRunningId(workflowId);
    await onRunWorkflow(workflowId);
    setRunningId(null);
  }

  if (workflows.length === 0) {
    return <div className="text-center text-gray-400 py-16">No dispatchable workflows found.</div>;
  }

  return (
    <ul role="list" className="divide-y divide-gray-700">
      {workflows.map((workflow) => (
        <li key={workflow.id} className="px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-200">{workflow.name}</p>
            <p className="text-sm text-gray-400 font-mono">{workflow.path}</p>
          </div>
          <button
            onClick={() => handleRun(workflow.id)}
            disabled={runningId === workflow.id}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed"
          >
            {runningId === workflow.id ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Triggering...
                </>
            ) : (
                <>
                  <PlayIcon className="-ml-1 mr-2 h-5 w-5" />
                  Run Workflow
                </>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
};
