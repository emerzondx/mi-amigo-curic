import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_dogs",
  title: "Listar perritos",
  description: "List dogs in the shelter, optionally filtered by adoption status or a name/breed search.",
  inputSchema: {
    status: z.string().trim().optional().describe("Filter by status, e.g. 'disponible' or 'adoptado'."),
    search: z.string().trim().optional().describe("Text to match against name or breed."),
    limit: z.number().int().min(1).max(100).default(25).describe("Maximum number of dogs to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ status, search, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    let query = supabase.from("dogs").select("*").order("created_at", { ascending: false }).limit(limit ?? 25);
    if (status) query = query.eq("status", status);
    if (search) query = query.or(`name.ilike.%${search}%,breed.ilike.%${search}%`);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? []) }],
      structuredContent: { dogs: data ?? [] },
    };
  },
});
