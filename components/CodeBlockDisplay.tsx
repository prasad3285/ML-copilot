
import React, { useState } from 'react';
import type { CodeBlock } from '../types';
import { ClipboardIcon } from './icons/ClipboardIcon';
import { QuestionMarkIcon } from './icons/QuestionMarkIcon';
import { ChartBarIcon } from './icons/ChartBarIcon';
import { OutputDisplay } from './OutputDisplay';

interface CodeBlockDisplayProps {
  codeBlock: CodeBlock;
}

export const CodeBlockDisplay: React.FC<CodeBlockDisplayProps> = ({ codeBlock }) => {
  const [copied, setCopied] = useState(false);
  const [isExplanationVisible, setIsExplanationVisible] = useState(false);
  const [isVisualizationVisible, setIsVisualizationVisible] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeBlock.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700">
      <div className="relative">
        <div className="absolute top-2 right-2 flex items-center space-x-2 z-10">
          <div className="relative">
            <button
              onClick={() => setIsExplanationVisible(!isExplanationVisible)}
              className="p-2 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-300 transition"
              aria-label="Show explanation"
            >
              <QuestionMarkIcon className="w-5 h-5" />
            </button>
            {isExplanationVisible && (
              <div
                className="absolute top-full right-0 mt-2 w-72 bg-gray-900 border border-gray-600 rounded-md shadow-lg p-3 text-sm text-gray-300"
                onClick={(e) => e.stopPropagation()}
              >
                <h4 className="font-semibold text-blue-300 mb-1">Why?</h4>
                {codeBlock.explanation}
              </div>
            )}
          </div>
          <button
            onClick={handleCopy}
            className="p-2 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-300 transition"
            aria-label="Copy code"
          >
            {copied ? (
              <span className="text-xs px-1">Copied!</span>
            ) : (
              <ClipboardIcon className="w-5 h-5" />
            )}
          </button>
        </div>
        <div className="p-4">
          <pre className="text-sm text-gray-200 overflow-x-auto bg-transparent pt-8">
            <code className="language-python">{codeBlock.code}</code>
          </pre>
        </div>
      </div>
      {codeBlock.output && codeBlock.outputType && (
        <div className="border-t border-gray-700 px-4 py-4">
          {codeBlock.outputType === 'chart' ? (
            <>
              <button
                onClick={() => setIsVisualizationVisible(!isVisualizationVisible)}
                className="flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ChartBarIcon className="w-5 h-5 mr-2" />
                {isVisualizationVisible ? 'Hide Visualisation' : 'Show Visualisation'}
              </button>
              {isVisualizationVisible && (
                <div className="mt-4 bg-gray-900 p-4 rounded-md">
                  <OutputDisplay outputType={codeBlock.outputType} output={codeBlock.output} />
                </div>
              )}
            </>
          ) : (
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wider">Output</h4>
              <OutputDisplay outputType={codeBlock.outputType} output={codeBlock.output} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};