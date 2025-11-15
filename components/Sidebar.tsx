
import React, { useState, useRef } from 'react';
import { SparklesIcon } from './icons/SparklesIcon';
import { CodeIcon } from './icons/CodeIcon';

interface SidebarProps {
  problemStatement: string;
  setProblemStatement: (value: string) => void;
  setInputData: (value: string) => void;
  setUploadedFileName: (name: string) => void;
  isLoading: boolean;
  steps: string[];
  activeStepIndex: number;
  setActiveStepIndex: (index: number) => void;
  isWorkflowGenerated: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  problemStatement,
  setProblemStatement,
  setInputData,
  setUploadedFileName,
  isLoading,
  steps,
  activeStepIndex,
  setActiveStepIndex,
  isWorkflowGenerated
}) => {
  const [fileName, setFileName] = useState('No file selected.');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      setUploadedFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setInputData(text);
      };
      reader.onerror = () => {
        console.error("Error reading file");
        setFileName("Error reading file.");
        setInputData('');
        setUploadedFileName('');
      };
      reader.readAsText(file);
    } else {
      setFileName('No file selected.');
      setInputData('');
      setUploadedFileName('');
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };


  return (
    <aside className="w-full md:w-1/3 max-w-md bg-gray-800 p-6 flex flex-col h-full border-r border-gray-700">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center">
          <SparklesIcon className="w-6 h-6 mr-2 text-blue-400" />
          ML Copilot
        </h1>
        <p className="text-gray-400 mt-1">
          Define your problem and data to generate an ML workflow.
        </p>
      </header>

      <div className="flex flex-col space-y-6">
        <div>
          <label htmlFor="problem-statement" className="block text-sm font-medium text-gray-300 mb-2">
            Problem Statement
          </label>
          <textarea
            id="problem-statement"
            rows={5}
            className="w-full bg-gray-700 border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            placeholder="e.g., Predict customer churn based on usage data."
            value={problemStatement}
            onChange={(e) => setProblemStatement(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Input Data File
          </label>
           <div className="mt-2 flex items-center space-x-3">
             <button
                type="button"
                onClick={triggerFileSelect}
                disabled={isLoading}
                className="px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-sm font-medium text-gray-200 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Choose File
              </button>
              <span className="text-sm text-gray-400 truncate flex-1" title={fileName}>
                {fileName}
              </span>
          </div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept=".csv,.json,.txt"
            disabled={isLoading}
          />
           <p className="text-xs text-gray-500 mt-2">Upload your data file (e.g., CSV, JSON).</p>
        </div>
      </div>

      <div className="flex-1 pt-6 mt-6 border-t border-gray-700 overflow-y-auto pr-2">
        <h2 className="text-lg font-semibold text-white mb-4">Workflow Steps</h2>
        <nav className="space-y-2">
            {steps.map((step, index) => (
                <button
                    key={index}
                    onClick={() => setActiveStepIndex(index)}
                    disabled={!isWorkflowGenerated || isLoading}
                    className={`w-full flex items-center text-left p-3 rounded-md transition-colors duration-150 font-medium
                        ${activeStepIndex === index && isWorkflowGenerated
                            ? 'bg-blue-600 text-white shadow-lg'
                            : 'text-gray-300 hover:bg-gray-700'
                        }
                        ${!isWorkflowGenerated
                            ? 'opacity-50 cursor-not-allowed'
                            : ''
                        }
                    `}
                >
                    <CodeIcon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <span>{step}</span>
                </button>
            ))}
        </nav>
      </div>
    </aside>
  );
};
