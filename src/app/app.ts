import { Component } from '@angular/core';
import { ResumeScreenerComponent } from './resume-screener/components/resume-screener.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ResumeScreenerComponent],
  templateUrl: './app.html', // Ye file aapke folder mein hogi
  styleUrl: './app.css'
})
export class App {
  title = 'insight-resume-screener';
}