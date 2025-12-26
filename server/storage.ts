import { type AssessmentReport } from "@shared/schema";

export interface IStorage {
  getReport(): Promise<AssessmentReport>;
}

export class MemStorage implements IStorage {
  async getReport(): Promise<AssessmentReport> {
    // Hardcoded data as per requirements (In-memory object)
    const data = {
      overallScore: "7.0",
      pronunciation: "7.5",
      fluency: "6.8",
      vocabulary: "7.2",
      grammar: "6.9"
    };
    
    // Feedback Logic
    const score = parseFloat(data.overallScore);
    let feedback = "Needs improvement.";
    if (score >= 8) {
      feedback = "Excellent performance with strong control.";
    } else if (score >= 6) {
      feedback = "Good performance with minor inaccuracies.";
    }

    return {
      ...data,
      feedback
    };
  }
}

export const storage = new MemStorage();
