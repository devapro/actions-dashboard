import type { WorkflowRun, Workflow, WorkflowRunStatus } from '../types';
import { WorkflowRunStatus as StatusEnum } from '../types';

const GITHUB_API_BASE = 'https://api.github.com';

const commonHeaders = {
  'Accept': 'application/vnd.github.v3+json',
  'X-GitHub-Api-Version': '2022-11-28',
};

const parseRepo = (repoFullName: string) => {
    const [owner, repo] = repoFullName.split('/');
    if (!owner || !repo) {
        throw new Error('Invalid repository format. Use "owner/repo".');
    }
    return { owner, repo };
}

const githubFetch = async (endpoint: string, options: RequestInit = {}) => {
    // In a standard web development setup (e.g., using Vite or Create React App),
    // you would create a `.env.local` file in your project root and place your environment variables there:
    // GITHUB_TOKEN=your_personal_access_token_here
    // PER_PAGE_COUNT=50
    // The build tool would then make these available as `process.env.*`.
    // This code reads those values to authenticate API requests and configure behavior.
    const GITHUB_TOKEN = (window as any).process?.env?.GITHUB_TOKEN;
    const authHeaders = GITHUB_TOKEN ? { 'Authorization': `Bearer ${GITHUB_TOKEN}` } : {};

    const response = await fetch(`${GITHUB_API_BASE}${endpoint}`, {
        ...options,
        headers: {
            ...commonHeaders,
            ...authHeaders,
            ...options.headers
        },
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `GitHub API error: ${response.status} ${response.statusText}` }));
        throw new Error(errorData.message || `An unknown error occurred`);
    }

    if (response.status === 204) {
        return null;
    }
    
    return response.json();
}

const mapStatus = (status: string, conclusion: string | null): WorkflowRunStatus => {
    if (status === 'in_progress') return StatusEnum.InProgress;
    if (status === 'queued' || status === 'waiting' || status === 'pending') return StatusEnum.Queued;
    if (status === 'completed') {
        switch(conclusion) {
            case 'success': return StatusEnum.Success;
            case 'failure': return StatusEnum.Failure;
            case 'cancelled':
            case 'skipped':
            case 'neutral':
            case 'timed_out':
                return StatusEnum.Cancelled;
            default: return StatusEnum.Failure;
        }
    }
    return StatusEnum.Queued;
};

export const fetchWorkflowRuns = async (repoFullName: string): Promise<WorkflowRun[]> => {
    const { owner, repo } = parseRepo(repoFullName);
    
    const perPageEnv = (window as any).process?.env?.PER_PAGE_COUNT;
    let perPage = parseInt(perPageEnv || '100', 10);
    if (isNaN(perPage) || perPage < 1) {
      perPage = 100; // Default to 100 if invalid
    } else if (perPage > 100) {
      perPage = 100; // Cap at GitHub's max per_page value
    }

    const data = await githubFetch(`/repos/${owner}/${repo}/actions/runs?per_page=${perPage}`);
    
    if (!data || !data.workflow_runs) {
        return [];
    }

    const runs: WorkflowRun[] = data.workflow_runs.map((run: any) => ({
        id: run.id,
        name: run.name,
        run_number: run.run_number,
        status: mapStatus(run.status, run.conclusion),
        event: run.event,
        commit: {
            sha: run.head_sha.substring(0, 7),
            message: run.head_commit ? run.head_commit.message.split('\n')[0] : `Triggered by ${run.event}`,
        },
        actor: {
            login: run.actor.login,
            avatar_url: run.actor.avatar_url,
        },
        created_at: run.created_at,
        html_url: run.html_url,
    }));
    return runs;
};

export const fetchWorkflows = async (repoFullName: string): Promise<Workflow[]> => {
    const { owner, repo } = parseRepo(repoFullName);
    const data = await githubFetch(`/repos/${owner}/${repo}/actions/workflows`);

    if (!data || !data.workflows) {
        return [];
    }

    const workflows: Workflow[] = data.workflows
        .filter((wf: any) => wf.state === 'active')
        .map((wf: any) => ({
            id: wf.id,
            name: wf.name,
            path: wf.path,
        }));
    return workflows;
};

export const triggerWorkflow = async (repoFullName: string, workflowId: number): Promise<void> => {
    const GITHUB_TOKEN = (window as any).process?.env?.GITHUB_TOKEN;
    if (!GITHUB_TOKEN) {
        throw new Error('A GitHub Personal Access Token is required to trigger workflows. For local development, please provide it via a GITHUB_TOKEN variable in your .env.local file.');
    }
    
    const { owner, repo } = parseRepo(repoFullName);
    const repoDetails = await githubFetch(`/repos/${owner}/${repo}`);
    const defaultBranch = repoDetails.default_branch;

    await githubFetch(`/repos/${owner}/${repo}/actions/workflows/${workflowId}/dispatches`, {
        method: 'POST',
        body: JSON.stringify({ ref: defaultBranch })
    });
};