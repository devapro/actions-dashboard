import React, { useState } from 'react';
import { XMarkIcon } from './icons/XMarkIcon';

// This is a simulation for the browser environment where process.env is not directly available.
// In a real build setup (like Vite), environment variables would be exposed here.


export const TokenBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  const GITHUB_TOKEN = (window as any).process?.env?.GITHUB_TOKEN;

  if (GITHUB_TOKEN || !isVisible) {
    return null; // Don't render if the token is present or banner is dismissed
  }

  return (
    <div className="bg-yellow-500/10 text-yellow-200 p-4 rounded-md mb-8 relative">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-yellow-300">Configuration Help</h3>
          <div className="mt-2 text-sm text-yellow-200">
            <p>
              To interact with private repositories or increase API rate limits, a GitHub Personal Access Token is recommended.
            </p>
            <p className="mt-2">
              For local development, create a <code className="bg-gray-800/50 font-mono px-1.5 py-0.5 rounded-md">.env.local</code> file in your project root and add your settings:
            </p>
            <div className="bg-gray-900/50 font-mono p-3 rounded-md mt-2 text-xs text-gray-300">
                <p>
                    <span className="select-all">GITHUB_TOKEN=your_personal_access_token</span>
                </p>
                <p className="mt-2">
                    <span className="text-gray-400"># Optional: Number of runs to fetch (1-100, default: 100)</span>
                    <br />
                    <span className="select-all">PER_PAGE_COUNT=100</span>
                </p>
            </div>
          </div>
        </div>
      </div>
       <div className="absolute top-0 right-0 pt-2 pr-2">
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="inline-flex bg-yellow-500/0 rounded-md p-1.5 text-yellow-300 hover:bg-yellow-500/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-yellow-500/10 focus:ring-yellow-600"
          aria-label="Dismiss"
        >
          <span className="sr-only">Dismiss</span>
          <XMarkIcon className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
