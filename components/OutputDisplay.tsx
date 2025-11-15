
import React from 'react';
import { BarChart } from './BarChart';
import { HistogramChart } from './HistogramChart';
import type { BarChartData, HistogramData } from '../types';

interface OutputDisplayProps {
  outputType?: 'table' | 'chart' | 'text';
  output?: string;
}

export const OutputDisplay: React.FC<OutputDisplayProps> = ({ outputType, output }) => {
  if (!outputType || !output) {
    return null;
  }

  const renderContent = () => {
    switch (outputType) {
      case 'table':
      case 'text':
        return (
          <pre className="text-sm text-gray-300 bg-gray-900 p-4 rounded-md overflow-x-auto">
            <code>{output}</code>
          </pre>
        );
      case 'chart':
        try {
          const chartData = JSON.parse(output);
          if (chartData.type === 'bar' && Array.isArray(chartData.data)) {
            return <BarChart data={chartData.data as BarChartData[]} />;
          }
          if (chartData.type === 'histogram' && chartData.data) {
            return <HistogramChart data={chartData.data as HistogramData} />;
          }
          return <p className="text-red-400">Unsupported chart type or invalid data.</p>;
        } catch (error) {
          console.error("Failed to parse chart data:", error);
          return <p className="text-red-400">Failed to render chart: Invalid JSON data.</p>;
        }
      default:
        return null;
    }
  };

  return <div>{renderContent()}</div>;
};