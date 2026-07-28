
export interface DemandDataPoint {
  timestamp: string;
  actual: number;
  predicted: number;
  station: string;
}

export interface MLAnalysisResponse {
  summary: string;
  detectedErrors: string[];
  recommendations: string[];
}

export type ViewType = 'DASHBOARD' | 'CODE_ANALYZER' | 'PREDICTION_MODEL';
