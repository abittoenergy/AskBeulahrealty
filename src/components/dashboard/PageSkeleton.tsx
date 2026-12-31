/** Shown inside the dashboard shell while a page loads its data. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="h-9 w-64 animate-pulse bg-plum-100" />
      <div className="mt-3 h-4 w-96 max-w-full animate-pulse bg-plum-100" />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse border-2 border-plum-100 bg-white" />
        ))}
      </div>
      <div className="mt-8 h-64 animate-pulse border-2 border-plum-100 bg-white" />
    </div>
  );
}
