
import React from 'react';
import { WorkflowRunStatus } from '../types';
import { CheckCircleIcon } from './icons/CheckCircleIcon';
import { XCircleIcon } from './icons/XCircleIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';
import { ClockIcon } from './icons/ClockIcon';
import { MinusCircleIcon } from './icons/MinusCircleIcon';

interface StatusBadgeProps {
  status: WorkflowRunStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const statusConfig = {
    [WorkflowRunStatus.Success]: {
      icon: <CheckCircleIcon className="h-6 w-6 text-green-400" />,
      text: 'Success',
    },
    [WorkflowRunStatus.Failure]: {
      icon: <XCircleIcon className="h-6 w-6 text-red-400" />,
      text: 'Failure',
    },
    [WorkflowRunStatus.InProgress]: {
      icon: <ArrowPathIcon className="h-6 w-6 text-blue-400 animate-spin" />,
      text: 'In Progress',
    },
    [WorkflowRunStatus.Queued]: {
      icon: <ClockIcon className="h-6 w-6 text-yellow-400" />,
      text: 'Queued',
    },
    [WorkflowRunStatus.Cancelled]: {
      icon: <MinusCircleIcon className="h-6 w-6 text-gray-500" />,
      text: 'Cancelled',
    },
  };

  const config = statusConfig[status];

  return <div title={config.text}>{config.icon}</div>;
};
