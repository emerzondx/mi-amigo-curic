import { Skeleton } from "@/components/ui/skeleton";
export function DogCardSkeleton() {
  return <div className="overflow-hidden rounded-lg border border-border bg-card" aria-hidden="true"><Skeleton className="aspect-square w-full rounded-none" /><div className="space-y-4 p-6"><Skeleton className="h-7 w-1/2" /><Skeleton className="h-4 w-3/4" /><Skeleton className="h-5 w-2/3" /><Skeleton className="h-12 w-full" /><Skeleton className="h-10 w-full" /></div></div>;
}
