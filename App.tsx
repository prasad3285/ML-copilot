
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainContent } from './components/MainContent';
import { generateMlWorkflow } from './services/geminiService';
import type { Workflow, WorkflowStep } from './types';

const PREDEFINED_STEPS = [
  'Data Loading & Initial Inspection',
  'Exploratory Data Analysis (EDA)',
  'Data Preprocessing and Cleaning',
  'Feature Engineering'
];

function App() {
  const [problemStatement, setProblemStatement] = useState('');
  const [inputData, setInputData] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [generatedWorkflow, setGeneratedWorkflow] = useState<Workflow | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleGenerate = async () => {
    if (!problemStatement.trim() || !inputData.trim() || !uploadedFileName.trim()) {
      setError('Please provide a problem statement and an input data file.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedWorkflow(null);
    setActiveStepIndex(0);
    try {
      const workflow = await generateMlWorkflow(problemStatement, inputData, uploadedFileName);
      setGeneratedWorkflow(workflow);
    } catch (e) {
      console.error(e);
      setError('Failed to generate workflow. Please check the console for details.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-screen font-sans">
      <Sidebar
        problemStatement={problemStatement}
        setProblemStatement={setProblemStatement}
        setInputData={setInputData}
        setUploadedFileName={setUploadedFileName}
        isLoading={isLoading}
        steps={PREDEFINED_STEPS}
        activeStepIndex={activeStepIndex}
        setActiveStepIndex={setActiveStepIndex}
        isWorkflowGenerated={!!generatedWorkflow}
      />
      <main className="flex-1 overflow-y-auto bg-gray-900">
        <MainContent
          activeStep={generatedWorkflow ? generatedWorkflow[activeStepIndex] : null}
          isLoading={isLoading}
          error={error}
          onGenerate={handleGenerate}
        />
      </main>
    </div>
  );
}

export default App;
