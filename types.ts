
export enum WorkflowRunStatus {
  Queued = 'queued',
  InProgress = 'in_progress',
  Success = 'success',
  Failure = 'failure',
  Cancelled = 'cancelled',
}

export interface Actor {
  login: string;
  avatar_url: string;
}

export interface Commit {
  sha: string;
  message: string;
}

export interface WorkflowRun {
  id: number;
  name: string;
  run_number: number;
  status: WorkflowRunStatus;
  event: string;
  commit: Commit;
  actor: Actor;
  created_at: string;
  html_url: string;
}

export interface Workflow {
  id: number;
  name: string;
  path: string;
}
