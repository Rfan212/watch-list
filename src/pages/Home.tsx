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

  //   HAPUS DATA FILM
  const deleteFilm = (id: number) => {
    const updatedFilm = films.filter((film) => film.id !== id);

    setFilms(updatedFilm);

    localStorage.setItem('films', JSON.stringify(updatedFilm));
  };

  return (
    <div className="">
      <div className="flex justify-self-center py-4 gap-10">
        <h1>MyWatch</h1>
        <input type="text" placeholder="Search my watchlist" className="border rounded-lg"></input>
        <Button onClick={handleClick}>+ Add New</Button>
      </div>
      <div className="mx-80">
        <h2>My Watchlist</h2>
        <div className="w-full h-150 rounded-lg border mt-3">
          {films.length === 0 ? (
            <div className="">
              <p>Belum ada film.</p>{' '}
            </div>
          ) : (
            films.map((film) => (
              <div key={film.id}>
                <div className="flex">
                  <div className="ms-auto">
                    <Button onClick={() => deleteFilm(film.id)}>Hapus</Button>
                  </div>
                </div>
                <div className="grid grid-flow-col grid-rows-3 gap-4">
                  <img className="row-span-3 max-h-50 max-w-50" src={film.image} alt={film.title} />
                  <h1>{film.title}</h1>
                  <p>{film.type}</p>
                  <p onClick={() => navigate(`/film/${film.id}`)} className="cursor-pointer">
                    Klik
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
