"use client";

import React, { useState, useEffect } from 'react';
import { Play, Tv, Film, Heart, Star, Info, Plus, Check, Flame, Sparkles, Radio, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import VideoPlayer from '../components/VideoPlayer';
import { supabase } from '../utils/supabase';

interface MediaItem {
  id: string;
  title: string;
  category: 'tv' | 'peliculas' | 'series';
  genre: string;
  rating: number;
  year: number;
  duration?: string;
  image: string;
  videoUrl: string;
  description: string;
  isTrending?: boolean;
}

interface HomeProps {
  activeTab: string;
  searchQuery: string;
  watchlist: string[];
  toggleWatchlist: (id: string) => void;
}

const MOCK_MEDIA_DATA: MediaItem[] = [
  {
    id: 'tv-1',
    title: 'Deportes Max HD',
    category: 'tv',
    genre: 'Deportes',
    rating: 4.9,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    description: 'Transmisión en vivo de los mejores eventos deportivos, fútbol internacional, tenis y automovilismo las 24 horas.',
    isTrending: true
  },
  {
    id: 'tv-2',
    title: 'Latino Noticias 24/7',
    category: 'tv',
    genre: 'Noticias',
    rating: 4.5,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1495020689067-958852a6565d?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    description: 'Mantente informado con las últimas noticias de América Latina y el mundo entero en tiempo real.',
  },
  {
    id: 'tv-3',
    title: 'Cine Acción Live',
    category: 'tv',
    genre: 'Cine',
    rating: 4.7,
    year: 2024,
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    description: 'Canal premium de películas de acción, suspenso y ciencia ficción sin cortes comerciales.',
    isTrending: true
  },
  {
    id: 'movie-1',
    title: 'El Camino del Guerrero',
    category: 'peliculas',
    genre: 'Acción / Drama',
    rating: 4.8,
    year: 2023,
    duration: '2h 15m',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    description: 'Un antiguo soldado debe emprender un viaje peligroso a través de tierras inhóspitas para salvar a su familia y redimir su pasado.',
    isTrending: true
  },
  {
    id: 'movie-2',
    title: 'Misterio en el Espacio',
    category: 'peliculas',
    genre: 'Ciencia Ficción',
    rating: 4.6,
    year: 2022,
    duration: '1h 58m',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    description: 'Una tripulación espacial descubre una señal de origen desconocido en los límites del sistema solar que cambiará el destino de la humanidad.',
  },
  {
    id: 'series-1',
    title: 'Imperio de Dinero',
    category: 'series',
    genre: 'Drama / Suspenso',
    rating: 4.9,
    year: 2023,
    duration: '1 Temporada',
    image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    description: 'En el despiadado mundo de las altas finanzas de Nueva York, un joven analista descubre una conspiración multimillonaria.',
    isTrending: true
  }
];

const Home: React.FC<HomeProps> = ({ activeTab, searchQuery, watchlist, toggleWatchlist }) => {
  const [mediaData, setMediaData] = useState<MediaItem[]>(MOCK_MEDIA_DATA);
  const [loading, setLoading] = useState(true);
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<string>('Todos');

  useEffect(() => {
    const fetchMedia = async () => {
      try {
        setLoading(true);
        // Intentamos cargar de la tabla 'media' en Supabase
        const { data, error } = await supabase
          .from('media')
          .select('*');

        if (error) {
          // Si la tabla no existe aún, usamos los datos de demostración de forma silenciosa
          setMediaData(MOCK_MEDIA_DATA);
        } else if (data && data.length > 0) {
          setMediaData(data as MediaItem[]);
        } else {
          setMediaData(MOCK_MEDIA_DATA);
        }
      } catch (err) {
        setMediaData(MOCK_MEDIA_DATA);
      } finally {
        setLoading(false);
      }
    };

    fetchMedia();
  }, []);

  // Filter items based on active tab, search query, and genre
  const filteredItems = mediaData.filter((item) => {
    // Tab filter
    if (activeTab === 'favoritos') {
      if (!watchlist.includes(item.id)) return false;
    } else if (activeTab !== 'todos' && item.category !== activeTab) {
      return false;
    }

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesTitle = item.title.toLowerCase().includes(query);
      const matchesGenre = item.genre.toLowerCase().includes(query);
      const matchesDesc = item.description.toLowerCase().includes(query);
      if (!matchesTitle && !matchesGenre && !matchesDesc) return false;
    }

    // Genre filter
    if (selectedGenre !== 'Todos' && item.genre !== selectedGenre && !item.genre.includes(selectedGenre)) {
      return false;
    }

    return true;
  });

  // Get unique genres for filter buttons
  const genres = ['Todos', ...Array.from(new Set(mediaData.map(item => item.genre.split(' / ')[0])))];

  const featuredItem = mediaData.find(item => item.isTrending) || mediaData[0];

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
        <p className="text-gray-400 text-sm">Cargando catálogo de streaming...</p>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 lg:px-8 py-6 pb-24">
      
      {/* Hero Banner (Only on Home/Todos tab and when no search query) */}
      {activeTab === 'todos' && !searchQuery && featuredItem && (
        <div className="relative rounded-3xl overflow-hidden mb-10 bg-gradient-to-r from-gray-950 via-gray-900/80 to-transparent border border-gray-800/50 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-gray-950/60 to-transparent z-10"></div>
          
          <img 
            src={featuredItem.image} 
            alt={featuredItem.title} 
            className="absolute right-0 top-0 w-full md:w-2/3 h-full object-cover opacity-40 md:opacity-60"
          />

          <div className="relative z-20 p-6 md:p-12 lg:p-16 max-w-2xl flex flex-col justify-center min-h-[400px]">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-500/20 text-red-400 border border-red-500/30">
                <Flame className="w-3.5 h-3.5 fill-red-400" />
                TENDENCIA HOY
              </span>
              <span className="text-xs text-gray-400 font-medium">• {featuredItem.genre}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
              {featuredItem.title}
            </h1>

            <p className="text-gray-300 text-sm md:text-base mb-6 line-clamp-3 leading-relaxed">
              {featuredItem.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={() => {
                  setSelectedMedia(featuredItem);
                  toast.success(`Reproduciendo: ${featuredItem.title}`);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all transform hover:scale-105"
              >
                <Play className="w-5 h-5 fill-white" />
                Ver Ahora
              </button>

              <button 
                onClick={() => toggleWatchlist(featuredItem.id)}
                className="flex items-center gap-2 px-5 py-3 bg-gray-900/90 hover:bg-gray-800 text-white font-semibold rounded-xl border border-gray-800 transition-all"
              >
                {watchlist.includes(featuredItem.id) ? (
                  <>
                    <Check className="w-5 h-5 text-green-400" />
                    En mi Lista
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" />
                    Mi Lista
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Genre Filter Pills */}
      {activeTab !== 'favoritos' && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                selectedGenre === genre
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/40'
                  : 'bg-gray-900 text-gray-400 border border-gray-800 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      )}

      {/* Section Title */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          {activeTab === 'tv' && <Radio className="w-5 h-5 text-red-500 animate-pulse" />}
          <h2 className="text-xl md:text-2xl font-bold text-white capitalize">
            {activeTab === 'todos' ? 'Recomendados para ti' : activeTab === 'favoritos' ? 'Mi Lista de Favoritos' : activeTab}
          </h2>
        </div>
        <span className="text-xs text-gray-400 font-medium">
          {filteredItems.length} {filteredItems.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      {/* Media Grid */}
      {filteredItems.length === 0 ? (
        <div className="text-center py-16 bg-gray-900/30 rounded-2xl border border-gray-800/50">
          <p className="text-gray-400 text-lg mb-2">No se encontraron resultados</p>
          <p className="text-gray-500 text-sm">Prueba buscando otra categoría o limpia los filtros.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredItems.map((item) => {
            const isFav = watchlist.includes(item.id);
            return (
              <div 
                key={item.id}
                className="group relative bg-gray-900/40 rounded-2xl overflow-hidden border border-gray-800/60 hover:border-blue-500/50 transition-all duration-300 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] sm:aspect-[2/3] overflow-hidden bg-gray-950">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 left-2 right-2 flex items-center justify-between z-10">
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-blue-600 text-white rounded uppercase tracking-wider">
                      {item.category === 'tv' ? 'En Vivo' : item.category}
                    </span>
                    
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleWatchlist(item.id);
                      }}
                      className="p-1.5 bg-gray-950/80 hover:bg-gray-900 text-gray-300 hover:text-red-500 rounded-full backdrop-blur-sm transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                  </div>

                  {/* Play Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
                    <button 
                      onClick={() => {
                        setSelectedMedia(item);
                        toast.success(`Reproduciendo: ${item.title}`);
                      }}
                      className="p-4 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-600/30 transform scale-90 group-hover:scale-100 transition-transform duration-300"
                    >
                      <Play className="w-6 h-6 fill-white" />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="text-[10px] text-gray-400 font-medium truncate">{item.genre}</span>
                      <div className="flex items-center gap-0.5 text-yellow-500 text-xs font-bold shrink-0">
                        <Star className="w-3 h-3 fill-yellow-500" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-800/50 text-[11px] text-gray-500">
                    <span>{item.year}</span>
                    <span>{item.duration || 'En Vivo'}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Video Player Modal */}
      {selectedMedia && (
        <VideoPlayer
          title={selectedMedia.title}
          category={selectedMedia.category}
          videoUrl={selectedMedia.videoUrl}
          onClose={() => setSelectedMedia(null)}
        />
      )}
    </main>
  );
};

export default Home;