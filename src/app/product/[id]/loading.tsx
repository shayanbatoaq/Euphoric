export default function LoadingProduct() {
  return (
    <div role="status" className="mx-auto grid min-h-screen max-w-7xl gap-12 px-6 pt-48 lg:grid-cols-2">
      <span className="sr-only">Loading fragrance</span>
      <div className="aspect-[4/5] bg-[#1C1C1E] motion-safe:animate-pulse" />
      <div className="space-y-8">
        <div className="h-12 w-3/4 bg-white/10" />
        <div className="h-6 w-1/3 bg-white/10" />
        <div className="h-28 bg-white/5" />
      </div>
    </div>
  );
}
