
import React from 'react';
import type { WorkflowRun } from '../types';
import { WorkflowRunItem } from './WorkflowRunItem';

interface WorkflowRunListProps {
  runs: WorkflowRun[];
}

export const WorkflowRunList: React.FC<WorkflowRunListProps> = ({ runs }) => {
  if (runs.length === 0) {
    return <div className="text-center text-gray-400 py-16">No workflow runs found.</div>;
  }

  return (
    <ul role="list" className="divide-y divide-gray-700">
      {runs.map((run) => (
        <WorkflowRunItem key={run.id} run={run} />
      ))}
    </ul>
  );
};
