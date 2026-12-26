export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <div className="container-wrap py-24">
        <div className="skeleton h-4 w-40" />
        <div className="skeleton mt-8 h-16 w-3/4" />
        <div className="skeleton mt-4 h-16 w-1/2" />
        <div className="skeleton mt-8 h-5 w-full max-w-2xl" />
        <div className="skeleton mt-3 h-5 w-full max-w-xl" />
        <div className="mt-10 flex gap-3">
          <div className="skeleton h-12 w-44" />
          <div className="skeleton h-12 w-36" />
        </div>
        <div className="mt-20 grid gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="card p-6">
              <div className="skeleton h-10 w-10" />
              <div className="skeleton mt-5 h-5 w-2/3" />
              <div className="skeleton mt-3 h-4 w-full" />
              <div className="skeleton mt-2 h-4 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
