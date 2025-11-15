
import { GoogleGenAI, Type } from "@google/genai";
import type { Workflow } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      stepTitle: {
        type: Type.STRING,
        description: "A short, descriptive title for the step (e.g., 'Data Loading & Initial Inspection', 'Exploratory Data Analysis (EDA)')."
      },
      stepRationale: {
        type: Type.STRING,
        description: "A concise explanation (2-3 sentences) of why this entire step is necessary for solving the provided problem statement."
      },
      codeBlocks: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            code: {
              type: Type.STRING,
              description: "The Python code snippet. Use popular libraries like pandas, numpy, scikit-learn, matplotlib, and seaborn."
            },
            explanation: {
              type: Type.STRING,
              description: "A clear, concise explanation of why this specific code block is being used and what it accomplishes in the context of the overall step."
            },
            outputType: {
              type: Type.STRING,
              description: "The type of simulated output. Can be 'table', 'chart', or 'text'. Only include for code that produces a visible output.",
              enum: ['table', 'chart', 'text']
            },
            output: {
              type: Type.STRING,
              description: "The simulated output from running the code. For 'table', this is a Markdown string. For 'chart', this is a JSON string of the data. For 'text', this is a plain text string."
            }
          },
          required: ["code", "explanation"]
        }
      }
    },
    required: ["stepTitle", "stepRationale", "codeBlocks"]
  }
};


export const generateMlWorkflow = async (problemStatement: string, inputData: string, fileName: string): Promise<Workflow> => {
  const prompt = `
    You are an expert Machine Learning Copilot acting as a Code Interpreter. Your task is to generate a complete, step-by-step Python code workflow based on a user-provided problem statement and input data.

    **Problem Statement:**
    ${problemStatement}
    
    **Uploaded Filename:**
    ${fileName}

    **Input Data (first 5 rows):**
    \`\`\`
    ${inputData.split('\n').slice(0, 6).join('\n')}
    \`\`\`

    **Instructions:**

    Generate a JSON object that represents the ML workflow. The workflow should cover the following steps in order: 'Data Loading & Initial Inspection', 'Exploratory Data Analysis (EDA)', 'Data Preprocessing and Cleaning', and 'Feature Engineering'.
    
    The user has uploaded a file named \`${fileName}\`. Your code for the 'Data Loading & Initial Inspection' step MUST use this exact filename. Assume the file is in the current working directory. The subsequent steps should assume the data is loaded into a pandas DataFrame named \`df\`.
    
    **Act as a Code Interpreter:** For each code block, you MUST simulate its execution on the provided data.
    - If the code produces a visible output (like \`df.head()\`, \`df.describe()\`, a plot, or \`print()\`), you MUST provide that output.
    - \`outputType\`: Specify the type of output:
        - "table": For tabular data (e.g., from \`df.head()\`, \`df.describe()\`).
        - "chart": For any data visualizations (e.g., histograms, bar charts).
        - "text": For simple text printouts (e.g., from \`df.info()\`, \`df.shape\`).
    - \`output\`: Provide the content of the output:
        - For "table", provide the output as a Markdown formatted table.
        - For "chart", provide the data needed to render the chart as a JSON string. The JSON object MUST have a "type" property.
          - For a bar chart, use the format: \`{"type": "bar", "data": [{"label": "Category A", "value": 42}, ...]}\`.
          - For a histogram, especially one with a 'hue', use the format: \`{"type": "histogram", "data": {"bins": [0, 10, 20, ...], "series": [{"name": "HueCategory1", "values": [count1, count2, ...]}, {"name": "HueCategory2", "values": [countA, countB, ...]}]}}\`. The length of each "values" array must be one less than the length of the "bins" array.
        - For "text", provide the output as a plain string, including the full output from commands like \`df.info()\`.
    - If a code block does not produce a visible output (e.g., importing libraries, defining a function, fitting a model), omit the \`outputType\` and \`output\` fields for that block.

    Your response MUST be ONLY the valid JSON object that conforms to the schema. Do not include any text, markdown formatting, or explanations outside of the JSON object itself.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate workflow from Gemini API.");
  }
};