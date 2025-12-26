import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.report.get.path, async (_req, res) => {
    const report = await storage.getReport();
    
    // Convert string decimals to numbers for the frontend
    const response = {
      overallScore: Number(report.overallScore),
      pronunciation: Number(report.pronunciation),
      fluency: Number(report.fluency),
      vocabulary: Number(report.vocabulary),
      grammar: Number(report.grammar),
      feedback: report.feedback
    };
    
    res.json(response);
  });

  return httpServer;
}
