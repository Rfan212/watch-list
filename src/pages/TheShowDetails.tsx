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
  };

  if (!film) {
    return <p>Film tidak ditemukan.</p>;
  }
  return (
    <div className="">
      <div className="flex">
        <div className="flex">
          <Button onClick={handleClick}>Back</Button>
          <div className="">
            <h1>{film.title}</h1>
          </div>
        </div>
        <div className="ms-auto">
          <Link to={`/edit-film/${film.id}`}>
            <Button>Edit</Button>
          </Link>
          <Button onClick={() => deleteFilm(film.id)}>Hapus</Button>
        </div>
      </div>
      <div className="grid grid-flow-col grid-rows-3 gap-4">
        <img className="row-span-3" src={film.image} alt={film.title} />
        <h1>{film.title}</h1>
        <p>{film.type}</p>
        <p>{film.des}</p>
      </div>
      <div className="flex">
        <h1>Episodes</h1>
        <Button className="ms-auto" onClick={toEpisode}>
          +Add Episodes
        </Button>
      </div>
      <div className="">
        <input type="text" placeholder="Search season" className="border rounded-lg"></input>
      </div>
      <div className="h-50 w-full border">
        {episodes.length === 0 ? (
          <div className="">
            <p>Belum ada videonya</p>
          </div>
        ) : (
          episodes.map((epis) => (
            <div key={epis.id} className="">
              <p>{epis.epsNum}</p>
              <p>{epis.epsTit}</p>
              <p>{epis.platform}</p>
              <a href={epis.link}>
                <p>Link</p>
              </a>
              <p>{epis.season}</p>
              <p>{epis.status ? 'Completed' : 'Watcing'}</p>
              <Button onClick={() => deleteEpis(epis.id)}> Hapus</Button>
              <Link to={`/edit-film/${film.id}`}>
                <Button>Edit</Button>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
