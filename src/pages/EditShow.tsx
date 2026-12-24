import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Film } from '@/types/Film';
import { Button } from '@/components/ui/button';

export default function EditShow() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }

  const { id } = useParams();

  const [image, setImage] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [des, setDes] = useState('');

  useEffect(() => {
    const savedFilm = localStorage.getItem('films');
    const films: Film[] = savedFilm ? JSON.parse(savedFilm) : [];

    const film = films.find((film) => film.id === Number(id));

    if (!film) {
      navigate('/');
      return;
    }

    setTitle(film.title);
    setType(film.type);
    setDes(film.des);
    setImage(film.image);
  }, [id, navigate]);

  const updateFilm = () => {
    const savedFilms = localStorage.getItem('films');

    const films: Film[] = savedFilms ? JSON.parse(savedFilms) : [];

    const updatedFilms = films.map((film) =>
      film.id === Number(id)
        ? {
            ...film,
            image,
            title,
            type,
            des,
          }
        : film,
    );
    localStorage.setItem('films', JSON.stringify(updatedFilms));

    navigate('/');
  };

  return (
    <div className="mx-100">
      <div className="flex gap-3 ">
        <Button onClick={handleClick}>←</Button>
        <h2>Add New Show / Movie</h2>
      </div>
      <div className="grid grid-flow-col grid-rows-3 gap-4">
        <div className="">
          <p>
            Title <span className="text-red-600">*</span>
          </p>
          <input type="text" placeholder="e.g. Attack on Titan" className="border rounded-sm" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <p>
            Type <span className="text-red-600">*</span>
          </p>
        </div>
        <div>
          <p>Description (optional)</p>
          <textarea name="" id="" className="border" value={des} onChange={(e) => setDes(e.target.value)}></textarea>
        </div>
      </div>
      <div className="">
        <Button onClick={handleClick}>Cancel</Button>
        <Button onClick={updateFilm}>Save</Button>
      </div>
    </div>
  );
}
