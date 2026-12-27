import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Film, Epis } from '@/types/Film';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

export default function TheShowDetails() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }
  function toEpisode() {
    navigate(`/addepisode/${id}`);
  }

  const { id } = useParams();

  const savedFilms = localStorage.getItem('films');

  const films: Film[] = savedFilms ? JSON.parse(savedFilms) : [];

  const film = films.find((film) => film.id === Number(id));

  const episodes = film?.episodes ?? [];

  // IMPORT ARRAY EPIS
  const [, setEpisod] = useState<Epis[]>([]);

  useEffect(() => {
    const savedEpisod = localStorage.getItem('episod');
    if (savedEpisod) {
      setEpisod(JSON.parse(savedEpisod));
    }
  }, []);

  //   HAPUS DATA EPIS
  const [, setFilms] = useState<Film[]>([]);
  const deleteEpis = (episodeId: number) => {
    const updatedEpis = films.map((episod) =>
      episod.id === Number(id)
        ? {
            ...episod,
            episodes: episod.episodes.filter((epis) => epis.id !== episodeId),
          }
        : episod,
    );

    localStorage.setItem('films', JSON.stringify(updatedEpis));

    setEpisod((prev) => prev.filter((epis) => epis.id !== episodeId));
  };

  //   HAPUS DATA FILM
  const deleteFilm = (id: number) => {
    const updatedFilm = films.filter((film) => film.id !== id);

    setFilms(updatedFilm);

    localStorage.setItem('films', JSON.stringify(updatedFilm));

    navigate('/');
  };

  // FILTER SEASON
  const [selectedSeason, setSelectedSeason] = useState('All');

  const seasons = [...new Set(episodes.map((epis) => epis.season))].sort((a, b) => Number(a) - Number(b));

  const filteredEpisodes = episodes.filter((epis) => selectedSeason === 'All' || epis.season === selectedSeason);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-50">
      {!film ? (
        <div className="flex justify-center items-center min-h-screen px-4 text-center text-2xl sm:text-3xl">
          <p>Film tidak ditemukan.</p>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-4 min-w-0">
              <Button variant="outline" onClick={handleClick} className="bg-gray-900 font-extrabold text-xl">
                ←
              </Button>
              <h1 className="text-xl sm:text-2xl font-semibold">{film.title}</h1>
            </div>
            <div className="flex gap-3 sm:ms-auto">
              <Link to={`/edit-film/${film.id}`}>
                <Button variant="outline" className="bg-blue-600 w-20">
                  Edit
                </Button>
              </Link>
              <Button variant="outline" className="bg-red-600 w-20" onClick={() => deleteFilm(film.id)}>
                Delete
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-6 md:gap-8">
            <div className="w-full h-80 sm:h-96 md:h-80 flex justify-center md:justify-start overflow-hidden">
              <img src={film.image} alt={film.title} className="w-full h-full object-contain object-top" />
            </div>
            <div className="flex flex-col gap-3 min-w-0">
              <h2 className="text-2xl font-semibold">{film.title}</h2>
              <div className="w-20 text-center text-xs px-3 py-1 rounded-full bg-purple-600">
                <p className="text-white">{film.type}</p>
              </div>
              <p className="text-gray-300">{film.genre}</p>
              <div className="md:flex-1 md:min-h-0 md:max-h-64 md:overflow-y-auto">
                <p className="leading-relaxed whitespace-pre-line">{film.des}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 my-6">
            {film.type === 'TV Series' && (
              <select value={selectedSeason} onChange={(e) => setSelectedSeason(e.target.value)} className="w-full sm:w-auto bg-gray-800 border border-gray-700 rounded-lg p-2 h-10">
                <option value="All">All Seasons</option>
                {seasons.map((season) => (
                  <option key={season} value={season}>
                    Season {season}
                  </option>
                ))}
              </select>
            )}
            <Button variant="outline" className="bg-purple-600 sm:bg-gray-900 w-full sm:w-auto sm:ms-auto h-10" onClick={toEpisode}>
              + Add Episode
            </Button>
          </div>
          <div className="min-h-32 max-h-96 w-full border border-gray-700 rounded-lg overflow-y-auto">
            {filteredEpisodes.length === 0 ? (
              <div className="flex justify-center items-center min-h-32 px-4 text-center text-gray-400">Belum ada daftar filmnya</div>
            ) : (
              filteredEpisodes.map((epis) => (
                <div key={epis.id} className="flex flex-col md:flex-row md:items-center gap-3 md:gap-5 p-4 border-b border-gray-700 last:border-b-0 hover:bg-gray-800">
                  <div className="flex items-center gap-3 md:gap-7 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-full border border-gray-400 flex items-center justify-center shrink-0 bg-gray-800">
                      <span className="text-xs">{epis.epsNum}</span>
                    </div>
                    <p className="font-medium min-w-0">{epis.epsTit}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 md:gap-5">
                    <a href={epis.link} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:underline">
                      Link
                    </a>
                    {film.type === 'TV Series' && <p className="text-sm whitespace-nowrap w-24">Season {epis.season}</p>}
                    <span className={`w-24 text-center text-xs px-3 py-1 rounded-full whitespace-nowrap ${epis.status ? 'bg-green-900 text-green-300' : 'bg-yellow-900 text-yellow-300'}`}>{epis.status ? 'Completed' : 'Watching'}</span>
                  </div>
                  <div className="flex items-center gap-2 md:ms-auto shrink-0">
                    <Link to={`/edit-episode/${film.id}/${epis.id}`}>
                      <Button variant="outline" className="bg-blue-600 w-18">
                        Edit
                      </Button>
                    </Link>
                    <Button variant="outline" className="bg-red-600 w-18" onClick={() => deleteEpis(epis.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
