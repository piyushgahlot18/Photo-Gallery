export default function SearchBar({ value, onSearch }) {
  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <div className="relative group">
        
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
        </div>

        <input
          type="text"
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by author name…"
          className="
            w-full pl-14 pr-6 py-4
            bg-white/90 backdrop-blur-sm
            border border-white/60
            rounded-2xl
            shadow-xl shadow-slate-200/60
            text-slate-700 placeholder-slate-400
            text-base font-medium
            outline-none
            focus:ring-4 focus:ring-blue-100 focus:border-blue-300
            transition-all duration-300
          "
        />

        
        {value && (
          <button
            onClick={() => onSearch('')}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            aria-label="Clear search"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
