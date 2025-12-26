import { pgTable, text, serial, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Although we are using in-memory data for this prototype, 
// defining the schema ensures type safety across frontend and backend.

export const assessmentResults = pgTable("assessment_results", {
  id: serial("id").primaryKey(),
  overallScore: numeric("overall_score").notNull(),
  pronunciation: numeric("pronunciation").notNull(),
  fluency: numeric("fluency").notNull(),
  vocabulary: numeric("vocabulary").notNull(),
  grammar: numeric("grammar").notNull(),
});

export const insertAssessmentResultSchema = createInsertSchema(assessmentResults).omit({ 
  id: true 
});

export type AssessmentResult = typeof assessmentResults.$inferSelect;
export type InsertAssessmentResult = z.infer<typeof insertAssessmentResultSchema>;

// API Response type including derived feedback
export interface AssessmentReport extends Omit<AssessmentResult, 'id'> {
  feedback: string;
}
