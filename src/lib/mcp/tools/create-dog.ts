import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "create_dog",
  title: "Agregar perrito",
  description: "Add a new dog to the shelter listing. Requires an administrator account.",
  inputSchema: {
    name: z.string().trim().min(1).max(100).describe("Dog's name."),
    breed: z.string().trim().min(1).max(100).describe("Breed or mix."),
    age: z.string().trim().min(1).max(50).describe("Age, e.g. '2 años'."),
    gender: z.string().trim().min(1).max(20).describe("Gender, e.g. 'macho' or 'hembra'."),
    size: z.string().trim().min(1).max(30).describe("Size, e.g. 'pequeño', 'mediano', 'grande'."),
    story: z.string().trim().min(1).max(4000).describe("The dog's story."),
    personality: z.array(z.string().trim().min(1).max(50)).default([]).describe("Personality traits."),
    status: z.string().trim().max(30).default("disponible").describe("Adoption status."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async (input, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase.from("dogs").insert(input).select().maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data) }],
      structuredContent: { dog: data },
    };
  },
});
