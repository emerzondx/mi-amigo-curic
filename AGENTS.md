# Project rules
- Use a shared public layout for the home and dog profile pages so visitor navigation and shelter contact information stay consistent.
- Store staff-confirmed medical status as nullable booleans; only explicit true values earn a public positive badge, to avoid misleading adopters.
- Keep discovery filters in URL parameters and apply them to paginated Lovable Cloud queries; generated age-in-months supports consistent age ranges.
- Run Vitest for domain rules with at most two workers; mock Lovable Cloud in frontend tests to avoid changing live records.
