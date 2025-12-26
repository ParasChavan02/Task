import { z } from 'zod';

// ============================================
// API CONTRACT
// ============================================
export const api = {
  report: {
    get: {
      method: 'GET' as const,
      path: '/api/report',
      responses: {
        200: z.object({
          overallScore: z.number(),
          pronunciation: z.number(),
          fluency: z.number(),
          vocabulary: z.number(),
          grammar: z.number(),
          feedback: z.string(),
        }),
      },
    },
  },
};

// ============================================
// HELPER
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ReportResponse = z.infer<typeof api.report.get.responses[200]>;
