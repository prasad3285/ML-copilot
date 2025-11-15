
import React from 'react';
import type { HistogramData } from '../types';

interface HistogramChartProps {
  data: HistogramData;
}

const COLORS = ["#3b82f6", "#ef4444", "#22c55e", "#eab308"];

export const HistogramChart: React.FC<HistogramChartProps> = ({ data }) => {
  if (!data || !data.bins || !data.series || data.series.length === 0) {
    return <div className="text-gray-400">No data available for chart.</div>;
  }

  const { bins, series } = data;
  
  const padding = { top: 20, right: 20, bottom: 60, left: 50 };
  const chartWidth = 500;
  const chartHeight = 250;
  
  const contentWidth = chartWidth - padding.left - padding.right;
  const contentHeight = chartHeight - padding.top - padding.bottom;

  const minBin = bins[0];
  const maxBin = bins[bins.length - 1];
  
  const maxValue = Math.max(...series.flatMap(s => s.values), 0);
  
  const xScale = (value: number) => padding.left + ((value - minBin) / (maxBin - minBin)) * contentWidth;
  const yScale = (value: number) => padding.top + contentHeight - (value / maxValue) * contentHeight;

  return (
    <div className="text-gray-300 text-xs">
      <svg width="100%" viewBox={`0 0 ${chartWidth} ${chartHeight}`}>
        {/* Y-axis */}
        {Array.from({ length: 6 }).map((_, i) => {
          const value = Math.round((maxValue / 5) * i);
          const y = yScale(value);
          return (
            <g key={`y-axis-${i}`}>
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

        {/* X-axis */}
        {bins.map((bin, i) => (
          <g key={`x-axis-${i}`}>
            <text x={xScale(bin)} y={chartHeight - padding.bottom + 15} textAnchor="middle" fill="currentColor">
              {bin}
            </text>
          </g>
        ))}

        {/* Bars */}
        {series.map((s, seriesIndex) => (
          <g key={s.name}>
            {s.values.map((value, valueIndex) => {
              const startBin = bins[valueIndex];
              const endBin = bins[valueIndex + 1];
              const barX = xScale(startBin);
              const barWidth = xScale(endBin) - barX;
              const barHeight = contentHeight - (yScale(value) - padding.top);

              return (
                <rect
                  key={`${s.name}-${valueIndex}`}
                  x={barX}
                  y={yScale(value)}
                  width={barWidth}
                  height={barHeight > 0 ? barHeight : 0}
                  fill={COLORS[seriesIndex % COLORS.length]}
                  opacity={0.6}
                />
              );
            })}
          </g>
        ))}
         <line
            x1={padding.left} y1={chartHeight - padding.bottom}
            x2={padding.left + contentWidth} y2={chartHeight - padding.bottom}
            stroke="rgba(255, 255, 255, 0.3)"
          />
      </svg>
       {/* Legend */}
       <div className="flex justify-center items-center space-x-4 mt-2">
        {series.map((s, i) => (
          <div key={s.name} className="flex items-center">
            <div
              className="w-3 h-3 rounded-sm mr-2"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            ></div>
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};