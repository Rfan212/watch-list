import { useEffect, useState } from 'react';
import type { Film } from '@/types/Film';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function ShowDetails() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }
  function toEdit() {
    navigate('/editshow');
  }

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
      {films.length === 0 ? (
        <div className="">
          <p>Belum ada film.</p> <Button onClick={handleClick}>Kembali</Button>{' '}
        </div>
      ) : (
        films.map((film) => (
          <div key={film.id}>
            <div className="flex">
              <div className="flex">
                <Button onClick={handleClick}>←</Button>
                <h1>{film.title}</h1>
              </div>
              <div className="">
                <Button onClick={toEdit}>Edit</Button>
                <Button onClick={() => deleteFilm(film.id)}>Hapus</Button>
              </div>
            </div>
            <p>{film.type}</p>
            <p>{film.des}</p>
            <img src={film.image} alt={film.title} />
          </div>
        ))
      )}
    </div>
  );
}
