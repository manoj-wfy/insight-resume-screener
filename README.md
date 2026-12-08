# 🎯 Insight Resume Screener

An AI-powered application built with **Angular** and **TypeScript** that automates the resume screening process. It compares a candidate's resume against a job description, calculates a match score, and highlights missing skills.


## ✨ Features
- **Resume vs JD Analysis:** Compares candidate resume with job description to calculate a match score.
- **Skill Gap Identification:** Lists the missing skills that the candidate needs to improve.
- **AI Summary:** Generates a short professional summary of the candidate's fit for the role.
- **Smart Fallback (Mock Mode):** Works without an API key to ensure the UI is always demonstrable.
- **Responsive UI:** Clean and professional SaaS-like dashboard built with custom CSS.

## 🛠️ Tech Stack
- **Framework:** Angular 17+ (Standalone Components)
- **Language:** TypeScript
- **Styling:** Custom CSS (Professional Dashboard Design)
- **AI Logic:** Mock Service Layer (Ready for OpenAI/OpenRouter integration)
- **State Management:** RxJS / Promises with Angular ChangeDetectorRef

## 🧠 Architecture & Walkthrough
1. **UI Layer:** User pastes the Job Description and Resume text into two text areas.
2. **Service Layer:** The `AiService` receives the text and runs a mock logic (checks for keywords like 'React' or 'Angular') to simulate AI analysis.
3. **Data Flow:** The service returns a `Promise` containing the `matchScore`, `missingSkills`, and `summary`.
4. **UI Update:** The component uses Angular's **`ChangeDetectorRef`** to immediately update the view with the result card once the Promise resolves.

## 💻 How to Run Locally
1. `npm install`
2. `npm run start`
3. Open `http://localhost:4200`

---
*Note: The app runs in 'Mock Mode' by default so you can test the UI/UX without any API keys.*