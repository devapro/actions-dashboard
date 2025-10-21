
import React from 'react';
import type { WorkflowRun } from '../types';
import { StatusBadge } from './StatusBadge';

interface WorkflowRunItemProps {
  run: WorkflowRun;
}

export const WorkflowRunItem: React.FC<WorkflowRunItemProps> = ({ run }) => {
  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return `${Math.floor(interval)} years ago`;
    interval = seconds / 2592000;
    if (interval > 1) return `${Math.floor(interval)} months ago`;
    interval = seconds / 86400;
    if (interval > 1) return `${Math.floor(interval)} days ago`;
    interval = seconds / 3600;
    if (interval > 1) return `${Math.floor(interval)} hours ago`;
    interval = seconds / 60;
    if (interval > 1) return `${Math.floor(interval)} minutes ago`;
    return `${Math.floor(seconds)} seconds ago`;
  };

  return (
    <li className="px-6 py-4 hover:bg-gray-700/50 transition-colors duration-150">
      <a href={run.html_url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 pt-1">
            <StatusBadge status={run.status} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-200 truncate">{run.name}</p>
              <div className="flex items-center space-x-3">
                <p className="text-xs text-gray-400">#{run.run_number}</p>
                <time dateTime={run.created_at} className="text-xs text-gray-400">{timeAgo(run.created_at)}</time>
              </div>
            </div>
            <p className="mt-1 text-sm text-gray-300 truncate">{run.commit.message}</p>
            <div className="mt-2 flex items-center text-xs text-gray-400 space-x-4">
              <div className="flex items-center space-x-2">
                <img className="h-5 w-5 rounded-full" src={run.actor.avatar_url} alt="" />
                <span>{run.actor.login}</span>
              </div>
              <span className="font-mono bg-gray-700 px-2 py-0.5 rounded">{run.commit.sha}</span>
              <span>triggered via <span className="font-medium text-gray-300">{run.event}</span></span>
            </div>
          </div>
        </div>
      </a>
    </li>
  );
};
