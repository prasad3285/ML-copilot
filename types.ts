
export interface CodeBlock {
  code: string;
  explanation: string;
  output?: string; // markdown for table, json string for chart, or plain text
  outputType?: 'table' | 'chart' | 'text';
}

export interface BarChartData {
  label: string;
  value: number;
}

export interface HistogramSeries {
    name: string;
    values: number[];
}

export interface HistogramData {
    bins: number[];
    series: HistogramSeries[];
}

export interface WorkflowStep {
  stepTitle: string;
  stepRationale: string;
  codeBlocks: CodeBlock[];
}

export type Workflow = WorkflowStep[];