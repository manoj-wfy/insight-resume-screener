export interface ScreeningResult {
  matchScore: number;
  missingSkills: string[];
  summary: string;
}

export interface AIResponse {
  matchScore: number;
  missingSkills: string[];
  summary: string;
}