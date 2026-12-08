import { Injectable } from '@angular/core';
import { AIResponse } from '../models/screening-result.model';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private useMockMode = true; 

  constructor() { }

  async screenResume(jobDescription: string, resumeText: string): Promise<AIResponse> {
    if (this.useMockMode) {
      await new Promise(resolve => setTimeout(resolve, 500)); 
      const isMatch = resumeText.toLowerCase().includes('react') || resumeText.toLowerCase().includes('angular');
      
      return {
        matchScore: isMatch ? 85 : 45,
        missingSkills: isMatch ? ['Node.js', 'AWS'] : ['React', 'TypeScript', 'Node.js'],
        summary: isMatch 
          ? "Strong candidate with relevant frontend experience. Good understanding of modern frameworks, but needs to improve backend skills." 
          : "Candidate lacks the required frontend framework experience. Needs significant upskilling."
      };
    }
    throw new Error('Real API not implemented yet');
  }
}