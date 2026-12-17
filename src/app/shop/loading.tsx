export default function LoadingShop() {
  return (
    <div role="status" className="min-h-screen pt-48">
      <span className="sr-only">Loading fragrances</span>
      <div className="mx-auto h-14 w-2/3 max-w-lg bg-white/10 motion-safe:animate-pulse" />
      <div className="mx-auto mt-32 grid max-w-6xl gap-8 px-6 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((id) => (
          <div key={id} className="aspect-[3/4] bg-[#1C1C1E] motion-safe:animate-pulse" />
        ))}
      </div>
    </div>
  );
}
