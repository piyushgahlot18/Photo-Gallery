import { useReducer, useCallback, useMemo, useEffect, useState } from 'react';
import { useFetchPhotos } from '../hooks/useFetchPhotos';
import { favouritesReducer, ACTIONS } from '../reducers/favouritesReducer';
import PhotoCard from './PhotoCard';
import SearchBar from './SearchBar';
import Loader from './Loader';

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos();

  const [query, setQuery] = useState('');

  const [favourites, dispatch] = useReducer(favouritesReducer, new Set());

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('fav_photos') || '[]');
      if (stored.length > 0) {
        dispatch({ type: ACTIONS.RESTORE, payload: stored });
      }
    } catch {
    }
  }, []);

  const handleSearch = useCallback((value) => {
    setQuery(value);
  }, []);

  const handleToggleFav = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE, payload: id });
  }, []);

  const filteredPhotos = useMemo(() => {
    if (!query.trim()) return photos;
    const q = query.toLowerCase().trim();
    return photos.filter((p) => p.author.toLowerCase().includes(q));
  }, [photos, query]);

  const favCount = favourites.size;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <header className="pt-16 pb-12 text-center px-4">

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-black text-slate-800 leading-tight mb-4">
          Photo{' '} Gallery   
        </h1>

        {favCount > 0 && (
          <div className="inline-flex items-center gap-2 mt-4 bg-red-50 border border-red-100 rounded-full px-4 py-2 shadow-sm">
            <svg className="w-4 h-4 text-red-500 fill-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            <span className="text-red-600 text-sm font-semibold">
              {favCount} favourite{favCount !== 1 ? 's' : ''} saved
            </span>
          </div>
        )}
      </header>

      <div className="pb-10">
        <SearchBar value={query} onSearch={handleSearch} />
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {loading && <Loader />}

        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="w-20 h-20 rounded-3xl bg-red-50 flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <div className="text-center">
              <h2 className="text-slate-700 font-semibold text-xl mb-1">Something went wrong</h2>
              <p className="text-slate-400 text-sm max-w-xs">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transition-all duration-200"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {query && (
              <p className="text-slate-500 text-sm mb-6 text-center">
                {filteredPhotos.length === 0
                  ? `No results for "${query}"`
                  : `${filteredPhotos.length} result${filteredPhotos.length !== 1 ? 's' : ''} for "${query}"`}
              </p>
            )}

            {filteredPhotos.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="w-20 h-20 rounded-3xl bg-slate-100 flex items-center justify-center">
                  <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                  </svg>
                </div>
                <p className="text-slate-500 font-medium">No photos match your search</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredPhotos.map((photo, i) => (
                  <div
                    key={photo.id}
                    style={{ animationDelay: `${Math.min(i * 40, 400)}ms` }}
                  >
                    <PhotoCard
                      photo={photo}
                      isFav={favourites.has(photo.id)}
                      onToggle={handleToggleFav}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}