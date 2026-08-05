import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listDogsTool from "./tools/list-dogs";
import getDogTool from "./tools/get-dog";
import createDogTool from "./tools/create-dog";
import updateDogTool from "./tools/update-dog";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "mi-amigo-curico",
  title: "Mi Amigo Curicó",
  version: "0.1.0",
  instructions:
    "Tools for Mi Amigo Curicó, the Curicó municipal dog shelter adoption site. Use `list_dogs` and `get_dog` to browse dogs available for adoption, and `create_dog` / `update_dog` to manage listings (administrators only).",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listDogsTool, getDogTool, createDogTool, updateDogTool],
});
