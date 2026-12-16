import { supabase } from "@/integrations/supabase/client";
import { ageBounds, safeNameSearch } from "./adoption";
export const dogSelection = "*, dog_images(image_url, display_order)" as const;
export type DogFilters = { search: string; size: string; gender: string; age: string };
export async function fetchDogPage(filters: DogFilters, offset: number) {
  let query = supabase.from("dogs").select(dogSelection).eq("status", "available");
  if (filters.search.trim()) query = query.ilike("name", `%${safeNameSearch(filters.search)}%`);
  if (filters.size) query = query.ilike("size", filters.size);
  if (filters.gender) query = query.ilike("gender", filters.gender);
  const age = ageBounds(filters.age);
  if (age) {
    query = query.gte("age_months", age.min);
    if (age.max !== undefined) query = query.lt("age_months", age.max);
  }
  const { data, error } = await query.order("created_at", { ascending: false }).order("id").range(offset, offset + 11);
  if (error) throw error;
  return data.map((dog) => ({ ...dog, image: [...dog.dog_images].sort((a, b) => a.display_order - b.display_order)[0]?.image_url || "" }));
}
