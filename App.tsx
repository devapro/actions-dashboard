
import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { WorkflowRunList } from './components/WorkflowRunList';
import { RunWorkflowList } from './components/RunWorkflowList';
import { fetchWorkflowRuns, fetchWorkflows, triggerWorkflow } from './services/mockApi';
import type { WorkflowRun, Workflow, WorkflowRunStatus } from './types';
import { TokenBanner } from './components/TokenBanner';

type Tab = 'history' | 'active' | 'run';

const App: React.FC = () => {
  const [repo, setRepo] = useState<string>('facebook/react');
  const [runs, setRuns] = useState<WorkflowRun[]>([]);
  const [workflows, setWorkflows] = useState<Workflow[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('history');
  
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<WorkflowRunStatus | 'all'>('all');

  const loadData = useCallback(async (currentRepo: string) => {
    if (!currentRepo) return;
    setIsLoading(true);
    setError(null);
    try {
      const [fetchedRuns, fetchedWorkflows] = await Promise.all([
        fetchWorkflowRuns(currentRepo),
        fetchWorkflows(currentRepo),
      ]);
      setRuns(fetchedRuns.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()));
      setWorkflows(fetchedWorkflows);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Failed to fetch data.';
      setError(`Error: ${errorMessage}. Please check the repository path and your network connection. A GITHUB_TOKEN may be required for private repos or to increase rate limits.`);
      setRuns([]);
      setWorkflows([]);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  useEffect(() => {
    loadData(repo);
  }, [repo, loadData]);


  const handleRepoSubmit = (newRepo: string) => {
    setRepo(newRepo);
  };

  const handleRunWorkflow = useCallback(async (workflowId: number) => {
    setError(null);
    try {
      await triggerWorkflow(repo, workflowId);
      // Give GitHub API a moment to create the new run before refetching
      setTimeout(() => {
        loadData(repo);
      }, 2000);
      setActiveTab('active');
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Failed to trigger workflow.';
      setError(errorMessage);
    }
  }, [repo, loadData]);
  
  const activeRuns = useMemo(() => 
    runs.filter(run => run.status === 'in_progress' || run.status === 'queued'),
    [runs]
  );
  
  const filteredHistoryRuns = useMemo(() => {
    const lowercasedSearchTerm = searchTerm.toLowerCase();
    return runs
      .filter(run => statusFilter === 'all' || run.status === statusFilter)
      .filter(run => 
        run.name.toLowerCase().includes(lowercasedSearchTerm) ||
        (run.commit.message && run.commit.message.toLowerCase().includes(lowercasedSearchTerm)) ||
        (run.actor.login && run.actor.login.toLowerCase().includes(lowercasedSearchTerm))
      );
  }, [runs, statusFilter, searchTerm]);

  const renderContent = () => {
    if (isLoading) {
      return <div className="text-center p-8">Loading workflow data for {repo}...</div>;
    }
    if (error) {
      return <div className="text-center p-8 text-red-400 whitespace-pre-wrap">{error}</div>;
    }

    switch(activeTab) {
      case 'history':
        return (
          <>
            <FilterBar 
              searchTerm={searchTerm} 
              setSearchTerm={setSearchTerm}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
            />
            <WorkflowRunList runs={filteredHistoryRuns} />
          </>
        );
      case 'active':
        return <WorkflowRunList runs={activeRuns} />;
      case 'run':
        return <RunWorkflowList workflows={workflows} onRunWorkflow={handleRunWorkflow} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header currentRepo={repo} onRepoSubmit={handleRepoSubmit} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <TokenBanner />
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden">
          <div className="border-b border-gray-700">
            <nav className="-mb-px flex space-x-6 px-6" aria-label="Tabs">
              <button
                onClick={() => setActiveTab('history')}
                className={`${activeTab === 'history' ? 'border-indigo-400 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                History <span className="bg-gray-700 text-gray-300 ml-2 py-0.5 px-2 rounded-full text-xs">{runs.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('active')}
                className={`${activeTab === 'active' ? 'border-indigo-400 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Active Runs <span className="bg-gray-700 text-gray-300 ml-2 py-0.5 px-2 rounded-full text-xs">{activeRuns.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('run')}
                className={`${activeTab === 'run' ? 'border-indigo-400 text-indigo-400' : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-500'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                Run Workflow
              </button>
            </nav>
          </div>
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;