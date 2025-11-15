
import React from 'react';
import type { WorkflowStep } from '../types';
import { LoadingSpinner } from './icons/LoadingSpinner';
import { SparklesIcon } from './icons/SparklesIcon';
import { CodeBlockDisplay } from './CodeBlockDisplay';

interface MainContentProps {
  activeStep: WorkflowStep | null;
  isLoading: boolean;
  error: string | null;
  onGenerate: () => void;
}

const WelcomeScreen: React.FC<Pick<MainContentProps, 'onGenerate'>> = ({ onGenerate }) => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8">
    <SparklesIcon className="w-24 h-24 text-blue-500 mb-6" />
    <h2 className="text-3xl font-bold text-white">Hi, I am your Data Science & Machine Learning copilot.</h2>
    <p className="mt-4 text-lg text-gray-400 max-w-2xl">
      Please upload data and give me the problem statement in the sidebar.
    </p>
    <div className="mt-8">
      <button
        onClick={onGenerate}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md flex items-center justify-center transition duration-200 text-lg"
      >
        Generate Workflow
      </button>
    </div>
  </div>
);

const StepDetailsView: React.FC<{ step: WorkflowStep }> = ({ step }) => (
    <div className="p-8 max-w-4xl mx-auto">
        <header className="mb-8">
            <h1 className="text-4xl font-bold text-white">{step.stepTitle}</h1>
        </header>
        <div className="mb-8 bg-gray-800 p-5 rounded-lg border border-gray-700">
             <h3 className="text-lg font-semibold text-blue-300 mb-2">Rationale</h3>
             <p className="text-gray-300 leading-relaxed">{step.stepRationale}</p>
        </div>
        <div className="space-y-6">
            {step.codeBlocks.map((block, index) => (
                <CodeBlockDisplay key={index} codeBlock={block} />
            ))}
        </div>
    </div>
);


export const MainContent: React.FC<MainContentProps> = ({ activeStep, isLoading, error, onGenerate }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
        <LoadingSpinner className="w-12 h-12 mb-4" />
        <p className="text-xl">Generating your ML workflow...</p>
        <p className="mt-2">This may take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full p-8">
        <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-md max-w-md text-center">
            <strong className="font-bold">An error occurred:</strong>
            <span className="block sm:inline ml-2">{error}</span>
        </div>
      </div>
    );
  }

  if (!activeStep) {
    return <WelcomeScreen onGenerate={onGenerate} />;
  }

  return <StepDetailsView step={activeStep} />;
};
