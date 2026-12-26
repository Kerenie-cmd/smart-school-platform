export default function Loading() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-900" />
      <p className="text-sm font-medium text-slate-600">Loading page...</p>
    </div>
  );
}
