import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";
import { escapeLikePattern, mergeDogSearchResults } from "../dog-search";

export default defineTool({
  name: "list_dogs",
  title: "Listar perritos",
  description: "List dogs in the shelter, optionally filtered by adoption status or a name/breed search.",
  inputSchema: {
    status: z.string().trim().max(30).optional().describe("Filter by status, e.g. 'disponible' or 'adoptado'."),
    search: z.string().trim().min(1).max(100).optional().describe("Literal text to match against name or breed."),
    limit: z.number().int().min(1).max(100).default(25).describe("Maximum number of dogs to return."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ status, search, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }

    const supabase = supabaseForUser(ctx);
    const resultLimit = limit ?? 25;
    const makeQuery = () => {
      let query = supabase
        .from("dogs")
        .select("*")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(resultLimit);
      if (status) query = query.eq("status", status);
      return query;
    };

    let dogs;
    if (search) {
      // Separate filters keep caller text out of PostgREST's raw OR-filter syntax.
      const pattern = `%${escapeLikePattern(search)}%`;
      const [nameResult, breedResult] = await Promise.all([
        makeQuery().ilike("name", pattern),
        makeQuery().ilike("breed", pattern),
      ]);
      const error = nameResult.error ?? breedResult.error;
      if (error) return { content: [{ type: "text", text: error.message }], isError: true };
      dogs = mergeDogSearchResults(nameResult.data ?? [], breedResult.data ?? [], resultLimit);
    } else {
      const { data, error } = await makeQuery();
      if (error) return { content: [{ type: "text", text: error.message }], isError: true };
      dogs = data ?? [];
    }

    return {
      content: [{ type: "text", text: JSON.stringify(dogs) }],
      structuredContent: { dogs },
    };
  },
});
