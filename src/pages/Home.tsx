import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import type { Film } from '@/types/Film';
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

  // FILTER NAMA FILM
  const [search, setSearch] = useState('');

  const filterFilm = films.filter((film) => film.title.toLowerCase().includes(search.toLowerCase()));

  // PRESENTASE WATCH
  const progresWatch = (film: Film) => {
    const totalEpisode = film.episodes.length;

    if (totalEpisode === 0) return 0;

    const watchEpis = film.episodes.filter((eps) => eps.status === true).length;

    return Math.round((watchEpis / totalEpisode) * 100);
  };

  return (
    <div className="bg-gray-900 text-gray-50">
      <div className="flex mx-20 py-4">
        <h1 className="text-3xl">MyWatch</h1>
        <div className="flex ms-auto gap-5">
          <input type="text" placeholder="Search my watchlist.." className="border rounded-lg px-3" value={search} onChange={(e) => setSearch(e.target.value)}></input>
          <Button variant="outline" onClick={handleClick} className="bg-purple-600">
            + Add New
          </Button>
        </div>
      </div>
      <div className="mx-20">
        <h2 className="text-xl">My Watchlist</h2>
        <div className="w-full h-150 border mt-3 rounded-lg">
          {films.length === 0 ? (
            <div className="flex justify-center h-full items-center text-3xl">
              <p>Ayo masukkan tontonan pertama</p>{' '}
            </div>
          ) : filterFilm.length === 0 ? (
            <p>Film tidak ditemukan.</p>
          ) : (
            filterFilm.map((film) => (
              <div key={film.id} onClick={() => navigate(`/film/${film.id}`)} className="cursor-pointer border m-5 rounded-2xl">
                <div className="grid grid-flow-col grid-rows-3 grid-cols-2 gap-4 mx-30 py-5">
                  <img className="row-span-3 max-h-50 max-w-50" src={film.image} alt={film.title} />
                  <h1 className="text-xl">{film.title}</h1>
                  <p>{film.type}</p>
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-purple-600 h-3 rounded-full"
                        style={{
                          width: `${progresWatch(film)}%`,
                        }}
                      />
                    </div>
                    <p className="shrink-0">{progresWatch(film)}%</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
