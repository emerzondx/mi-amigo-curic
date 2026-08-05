import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "update_dog",
  title: "Actualizar perrito",
  description: "Update fields of an existing dog, such as its adoption status. Requires an administrator account.",
  inputSchema: {
    dog_id: z.string().uuid().describe("The dog's id."),
    name: z.string().trim().min(1).max(100).optional(),
    breed: z.string().trim().min(1).max(100).optional(),
    age: z.string().trim().min(1).max(50).optional(),
    gender: z.string().trim().min(1).max(20).optional(),
    size: z.string().trim().min(1).max(30).optional(),
    story: z.string().trim().min(1).max(4000).optional(),
    personality: z.array(z.string().trim().min(1).max(50)).optional(),
    status: z.string().trim().max(30).optional().describe("Adoption status, e.g. 'disponible' or 'adoptado'."),
  },
  annotations: { readOnlyHint: false, destructiveHint: true, openWorldHint: false },
  handler: async ({ dog_id, ...fields }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const updates = Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined));
    if (Object.keys(updates).length === 0) {
      return { content: [{ type: "text", text: "No fields to update" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase.from("dogs").update(updates).eq("id", dog_id).select().maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data) return { content: [{ type: "text", text: "Dog not found or not permitted" }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { dog: data },
    };
  },
});
