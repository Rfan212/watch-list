import { useEffect, useState } from 'react';
import type { Film, Epis } from '@/types/Film';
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
  function toEpisode() {
    navigate('/addepisode');
  }

  //   IMPORT ARRAY FILM
  const [films, setFilms] = useState<Film[]>([]);

  useEffect(() => {
    const savedFilms = localStorage.getItem('films');
    if (savedFilms) {
      setFilms(JSON.parse(savedFilms));
    }
  }, []);

  // IMPORT ARRAY EPIS
  const [episod, setEpisod] = useState<Epis[]>([]);

  useEffect(() => {
    const savedEpisod = localStorage.getItem('episod');
    if (savedEpisod) {
      setEpisod(JSON.parse(savedEpisod));
    }
  }, []);

  //   HAPUS DATA FILM
  const deleteFilm = (id: number) => {
    const updatedFilm = films.filter((film) => film.id !== id);

    setFilms(updatedFilm);

    localStorage.setItem('films', JSON.stringify(updatedFilm));
  };

  //   HAPUS DATA EPIS
  const deleteEpis = (id: number) => {
    const updatedEpis = episod.filter((epis) => epis.id !== id);

    setEpisod(updatedEpis);

    localStorage.setItem('episod', JSON.stringify(updatedEpis));
  };

  return (
    <div className="">
      <div className="mx-20">
        {films.length === 0 ? (
          <div className="">
            <p>Belum ada film.</p> <Button onClick={handleClick}>Back</Button>{' '}
          </div>
        ) : (
          films.map((film) => (
            <div key={film.id}>
              <div className="flex">
                <div className="flex">
                  <Button onClick={handleClick}>Back</Button>
                  <div className="">
                    <h1>{film.title}</h1>
                  </div>
                </div>
                <div className="ms-auto">
                  <Button onClick={toEdit}>Edit</Button>
                  <Button onClick={() => deleteFilm(film.id)}>Hapus</Button>
                </div>
              </div>
              <div className="grid grid-flow-col grid-rows-3 gap-4">
                <img className="row-span-3" src={film.image} alt={film.title} />
                <h1>{film.title}</h1>
                <p>{film.type}</p>
                <p>{film.des}</p>
              </div>
            </div>
          ))
        )}
        <div className="flex">
          <h1>Episodes</h1>
          <Button className="ms-auto" onClick={toEpisode}>
            +Add Episodes
          </Button>
        </div>
        <div className="h-50 w-full border">
          {episod.length === 0 ? (
            <div className="">
              <p>Belum ada videonya</p>
            </div>
          ) : (
            episod.map((epis) => (
              <div key={epis.id} className="">
                <p>{epis.epsNum}</p>
                <p>{epis.epsTit}</p>
                <p>{epis.platform}</p>
                <a href={epis.link}>
                  <p>Link</p>
                </a>
                <p>{epis.status ? 'Completed' : 'Watcing'}</p>
                <Button onClick={() => deleteEpis(epis.id)}>Hapus</Button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
