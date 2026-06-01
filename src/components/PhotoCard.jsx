import { useState } from 'react';

/**
 * @param {{ photo: Object, isFav: boolean, onToggle: Function }} props
 */
export default function PhotoCard({ photo, isFav, onToggle }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [heartAnim, setHeartAnim] = useState(false);

  const { id, author, width, height } = photo;
  const imageUrl = `https://picsum.photos/id/${id}/600/400`;

  function handleHeartClick() {
  
    setHeartAnim(true);
    setTimeout(() => setHeartAnim(false), 400);
    onToggle(id);
  }

  return (
    <article
      className="
        bg-white rounded-3xl overflow-hidden
        shadow-lg hover:shadow-2xl
        hover:-translate-y-2 hover:scale-[1.02]
        transition-all duration-300 ease-out
        card-enter group cursor-pointer
        flex flex-col
      "
    >
     
      <div className="relative overflow-hidden h-56 bg-slate-100">
        
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-slate-200 to-slate-100 animate-pulse" />
        )}
        <img
          src={imageUrl}
          alt={`Photo by ${author}`}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />

       
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

       
        <div className="absolute bottom-3 left-3 bg-black/40 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium">
          {width} × {height}
        </div>
      </div>

      
      <div className="flex items-center justify-between px-5 py-4 gap-3">
        
        <div className="flex items-center gap-3 min-w-0">
          
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold shadow-md">
            {author.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-slate-800 font-semibold text-sm truncate">{author}</p>
            <p className="text-slate-400 text-xs">Photographer</p>
          </div>
        </div>

        
        <button
          onClick={handleHeartClick}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={isFav}
          className={`
            flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
            transition-all duration-200
            ${isFav
              ? 'bg-red-50 hover:bg-red-100 shadow-sm shadow-red-200'
              : 'bg-slate-100 hover:bg-slate-200'
            }
            ${heartAnim ? 'heart-animate' : ''}
          `}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`w-5 h-5 transition-all duration-200 ${isFav ? 'text-red-500 fill-red-500' : 'text-slate-400 fill-transparent'}`}
            stroke="currentColor"
            strokeWidth={isFav ? 0 : 2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
    </article>
  );
}
