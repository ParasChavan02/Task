import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useReport() {
  return useQuery({
    queryKey: [api.report.get.path],
    queryFn: async () => {
      const res = await fetch(api.report.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch assessment report");
      return api.report.get.responses[200].parse(await res.json());
    },
  });
}
