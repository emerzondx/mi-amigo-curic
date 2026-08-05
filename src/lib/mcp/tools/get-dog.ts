import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_dog",
  title: "Ver perrito",
  description: "Get one dog's full profile, including its photo gallery, by dog id.",
  inputSchema: { dog_id: z.string().uuid().describe("The dog's id.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ dog_id }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    const { data: dog, error } = await supabase.from("dogs").select("*").eq("id", dog_id).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!dog) return { content: [{ type: "text", text: `No dog found with id ${dog_id}` }], isError: true };
    const { data: images } = await supabase
      .from("dog_images")
      .select("image_url, display_order")
      .eq("dog_id", dog_id)
      .order("display_order", { ascending: true });
    const result = { ...dog, images: images ?? [] };
    return {
      content: [{ type: "text", text: JSON.stringify(result) }],
      structuredContent: { dog: result },
    };
  },
});
