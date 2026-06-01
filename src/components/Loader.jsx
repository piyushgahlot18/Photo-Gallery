export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-6">
      
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 border-r-purple-400 spinner" />
        <div className="absolute inset-2 rounded-full border-4 border-transparent border-t-purple-300 spinner" style={{ animationDirection: 'reverse', animationDuration: '0.6s' }} />
      </div>
      <div className="text-center">
        <p className="text-slate-600 font-medium text-lg tracking-wide">Curating your gallery…</p>
        <p className="text-slate-400 text-sm mt-1">Fetching stunning photos</p>
      </div>
    </div>
  );
}
