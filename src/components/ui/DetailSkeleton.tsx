/** Placeholder shown while a detail page's URL-specific content streams in. */
export function DetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="skeleton h-[460px] w-full sm:h-[540px]" />
      <div className="container-x grid gap-6 py-14 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="skeleton h-24 rounded-2xl" />
          <div className="skeleton h-56 rounded-3xl" />
          <div className="skeleton h-72 rounded-3xl" />
        </div>
        <div className="skeleton h-[560px] rounded-3xl" />
      </div>
    </div>
  );
}
