import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Film } from '@/types/Film';
import { Button } from '@/components/ui/button';
import Select from 'react-select';

const options = [
  { value: 'TV Series', label: 'TV Series' },
  { value: 'Movie', label: 'Movie' },
];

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

  // INPUT UPLOAD GAMBAR
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      alert('Format gambar harus JPG, PNG, atau WEBP');
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Ukuran maksimal 2 MB');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setImage(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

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

    navigate(`/film/${id}`);
  };

  return (
    <div className="mx-100">
      <div className="flex gap-3 ">
        <Button onClick={handleClick}>←</Button>
        <h2>Add New Show / Movie</h2>
      </div>
      <div className="w-80 h-120 border rounded-lg row-span-3">
        <input type="file" accept="image/*" onChange={handleUpload} />
        {image && <img src={image} alt="preview" width="150" />}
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
          <Select options={options} onChange={(selected) => setType(selected?.value ?? '')}></Select>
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
