interface DogSearchRow {
  id: string;
  created_at: string | null;
}

/** Treat search text as literal text rather than SQL LIKE wildcards. */
export function escapeLikePattern(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/%/g, "\\%").replace(/_/g, "\\_");
}

/** Combine name and breed matches without duplicates, preserving newest-first order. */
export function mergeDogSearchResults<T extends DogSearchRow>(
  nameMatches: T[],
  breedMatches: T[],
  limit: number,
): T[] {
  const uniqueDogs = new Map<string, T>();
  for (const dog of [...nameMatches, ...breedMatches]) {
    if (!uniqueDogs.has(dog.id)) uniqueDogs.set(dog.id, dog);
  }

  return [...uniqueDogs.values()]
    .sort((a, b) => {
      const dateDifference = Date.parse(b.created_at ?? "") - Date.parse(a.created_at ?? "");
      return (Number.isNaN(dateDifference) ? 0 : dateDifference) || a.id.localeCompare(b.id);
    })
    .slice(0, limit);
}
