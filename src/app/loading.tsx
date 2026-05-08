export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10">
      <div className="rounded-3xl bg-white ring-1 ring-black/10 shadow-[--color-shadow] p-6 sm:p-8">
        <div className="h-4 w-40 rounded bg-black/10 animate-pulse" />
        <div className="mt-4 h-9 w-3/4 rounded bg-black/10 animate-pulse" />
        <div className="mt-3 h-4 w-2/3 rounded bg-black/10 animate-pulse" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-3xl bg-[#F8F9FA] ring-1 ring-black/10 p-5"
            >
              <div className="h-4 w-28 rounded bg-black/10 animate-pulse" />
              <div className="mt-3 h-3 w-full rounded bg-black/10 animate-pulse" />
              <div className="mt-2 h-3 w-5/6 rounded bg-black/10 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

