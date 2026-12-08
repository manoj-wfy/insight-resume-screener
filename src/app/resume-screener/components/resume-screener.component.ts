import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AiService } from '../services/ai.service';
import { ScreeningResult } from '../models/screening-result.model';

@Component({
  selector: 'app-resume-screener',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './resume-screener.component.html'
})
export class ResumeScreenerComponent {
  jobDescription: string = '';
  resumeText: string = '';
  loading: boolean = false;
  result: ScreeningResult | null = null;
  error: string = '';

  constructor(private aiService: AiService, private cdr: ChangeDetectorRef) {}

  analyzeResume() {
    if (!this.jobDescription || !this.resumeText) {
      this.error = 'Please fill in both Job Description and Resume.';
      this.cdr.detectChanges();
      return;
    }

    this.loading = true;
    this.error = '';
    this.result = null;
    this.cdr.detectChanges(); // Force UI to show loading spinner

    this.aiService.screenResume(this.jobDescription, this.resumeText)
      .then((aiResponse) => {
        this.result = {
          matchScore: aiResponse.matchScore,
          missingSkills: aiResponse.missingSkills,
          summary: aiResponse.summary
        };
        this.loading = false;
        this.cdr.detectChanges(); // Force UI to show result
      })
      .catch((err) => {
        console.error(err);
        this.error = 'Failed to analyze resume. Please try again.';
        this.loading = false;
        this.cdr.detectChanges();
      });
  }
}