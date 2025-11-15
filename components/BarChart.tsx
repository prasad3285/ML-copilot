
import React from 'react';

interface BarChartProps {
  data: { label: string; value: number }[];
}

export const BarChart: React.FC<BarChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-gray-400">No data available for chart.</div>;
  }

  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const chartWidth = 500;
  const chartHeight = 250;
  
  const contentWidth = chartWidth - padding.left - padding.right;
  const contentHeight = chartHeight - padding.top - padding.bottom;
  
  const maxValue = Math.max(...data.map(d => d.value), 0);
  
  const barWidth = contentWidth / data.length * 0.7;
  const barSpacing = contentWidth / data.length * 0.3;

  return (
    <div className="text-gray-300 text-xs">
      <svg width="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        {/* Y-axis */}
        {Array.from({ length: 6 }).map((_, i) => {
          const value = Math.round((maxValue / 5) * i);
          const y = padding.top + contentHeight - (value / maxValue) * contentHeight;
          return (
            <g key={i}>
              <text x={padding.left - 8} y={y + 3} textAnchor="end" fill="currentColor">
                {value}
              </text>
              <line
                x1={padding.left} y1={y}
                x2={padding.left + contentWidth} y2={y}
                stroke="rgba(255, 255, 255, 0.1)"
              />
            </g>
          );
        })}

        {/* Bars and X-axis labels */}
        {data.map((d, i) => {
          const barHeight = (d.value / maxValue) * contentHeight;
          const x = padding.left + i * (barWidth + barSpacing) + barSpacing / 2;
          const y = padding.top + contentHeight - barHeight;

          return (
            <g key={d.label}>
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight > 0 ? barHeight : 0}
                fill="url(#barGradient)"
                rx="2"
              />
              <text
                x={x + barWidth / 2}
                y={padding.top + contentHeight + 15}
                textAnchor="middle"
                fill="currentColor"
              >
                {d.label}
              </text>
            </g>
          );
        })}

        <defs>
          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};