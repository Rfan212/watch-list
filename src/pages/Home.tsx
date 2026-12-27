import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import type { Film, Epis } from '@/types/Film';
import { useEffect, useState } from 'react';

export default function Home() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/NewShow');
  }

  //   IMPORT ARRAY FILM
  const [films, setFilms] = useState<Film[]>([]);

  useEffect(() => {
    const savedFilms = localStorage.getItem('films');
    if (savedFilms) {
      setFilms(JSON.parse(savedFilms));
    }
  }, []);

  // FILTER FILM
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filterFilm = films.filter((film) => {
    const matchSearch = film.title.toLowerCase().includes(search.toLowerCase());

    const matchType = filterType === 'All' || film.type === filterType;

    return matchSearch && matchType;
  });

  // PRESENTASE WATCH
  const progresWatch = (film: Film) => {
    const totalEpisode = film.episodes.length;

    if (totalEpisode === 0) return 0;

    const watchEpis = film.episodes.filter((eps) => eps.status === true).length;

    return Math.round((watchEpis / totalEpisode) * 100);
  };

  // PRESENTASE SEASON
  const progresSeason = (episodes: Epis[], season: string) => {
    const seasonEpisodes = episodes.filter((epis) => epis.season === season);

    if (seasonEpisodes.length === 0) return 0;

    const watched = seasonEpisodes.filter((epis) => epis.status).length;

    return Math.round((watched / seasonEpisodes.length) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-50">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 px-4 sm:px-6 lg:px-10 py-4">
        <h1 className="text-3xl font-semibold">MyWatch</h1>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 sm:ms-auto">
          <input type="text" placeholder="Search my watchlist.." className="border rounded-lg px-3 py-2 h-10 w-full sm:w-64 bg-gray-800" value={search} onChange={(e) => setSearch(e.target.value)} />
          <Button variant="outline" onClick={handleClick} className="bg-purple-600 h-10 w-full sm:w-auto">
            + Add New
          </Button>
        </div>
      </div>
      <div className="px-4 sm:px-6 lg:px-10 pb-6">
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="border rounded-lg px-3 h-7 w-full sm:w-30 bg-gray-900">
          <option value="All">All</option>
          <option value="TV Series">TV Series</option>
          <option value="Movie">Movie</option>
        </select>
        <div className="w-full h-150 border mt-3 rounded-lg overflow-y-auto">
          {films.length === 0 ? (
            <div className="flex justify-center items-center h-full text-center text-xl sm:text-3xl px-4">
              <p>Ayo masukkan tontonan pertama</p>
            </div>
          ) : filterFilm.length === 0 ? (
            <div className="flex justify-center items-center h-full text-center text-xl sm:text-3xl px-4">
              <p>Film tidak ditemukan</p>
            </div>
          ) : (
            filterFilm.map((film) => {
              const seasons = [...new Set((film.episodes ?? []).map((epis) => epis.season))].sort((a, b) => Number(a) - Number(b));
              return (
                <div key={film.id} onClick={() => navigate(`/film/${film.id}`)} className="cursor-pointer border m-3 sm:m-5 rounded-2xl hover:bg-gray-800 transition">
                  <div className="grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)_minmax(220px,1fr)] gap-5 lg:gap-10 p-4 sm:p-5">
                    <div className="flex justify-center items-start">
                      <img className="w-40 h-52 object-cover rounded-lg" src={film.image} alt={film.title} />
                    </div>
                    <div className="flex flex-col gap-4 min-w-0">
                      <h2 className="text-xl font-semibold">{film.title}</h2>
                      <div className="w-20 text-center text-xs px-3 py-1 rounded-full bg-purple-600">
                        <p className="text-white">{film.type}</p>
                      </div>
                      <p className="text-gray-400">{film.genre}</p>
                      {progresWatch(film) === 100 ? (
                        <p className="text-sm text-green-400 font-semibold">Completed</p>
                      ) : (
                        <div>
                          <div className="flex justify-between mb-2">
                            <p className="text-sm font-medium">Total Progress</p>
                            <p className="text-sm shrink-0">{progresWatch(film)}%</p>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-3">
                            <div
                              className="bg-purple-600 h-3 rounded-full"
                              style={{
                                width: `${progresWatch(film)}%`,
                              }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col gap-4 min-w-0">
                      {film.type === 'TV Series' && seasons.length > 0 && (
                        <div className="pt-3 lg:pt-0">
                          <h3 className="font-medium mb-3">Season Progress</h3>
                          <div className="flex flex-col gap-4">
                            {seasons.map((season) => (
                              <div key={season}>
                                <div className="flex justify-between mb-2">
                                  <p className="text-sm">Season {season}</p>
                                  {progresSeason(film.episodes ?? [], season) !== 100 && <p className="text-sm shrink-0">{progresSeason(film.episodes ?? [], season)}%</p>}
                                </div>
                                {progresSeason(film.episodes ?? [], season) === 100 ? (
                                  <p className="text-sm text-green-400 font-semibold">Completed</p>
                                ) : (
                                  <div className="w-full h-3 bg-gray-700 rounded-full">
                                    <div
                                      className="h-3 bg-purple-600 rounded-full"
                                      style={{
                                        width: `${progresSeason(film.episodes ?? [], season)}%`,
                                      }}
                                    />
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
