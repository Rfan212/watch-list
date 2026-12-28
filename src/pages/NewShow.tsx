import { Button } from '@/components/ui/button';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';
import type { Film } from '@/types/Film';

const options = [
  { value: 'TV Series', label: 'TV Series' },
  { value: 'Movie', label: 'Movie' },
];

const customStyles = {
  control: (provided: any) => ({
    ...provided,
    width: '100%',
    borderRadius: '8px',
    boxShadow: 'none',
    textAlign: 'left',
    backgroundColor: '#111827',

    '&:hover': {
      backgroundColor: '#1f2937',
      borderColor: '#f9fafb',
    },
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    color: state.isSelected ? 'black' : 'grey',
    backgroundColor: state.isSelected ? 'Lightgrey' : 'White',
  }),
  singleValue: (provided: any) => ({
    ...provided,
    color: '#f9fafb',
  }),
};

export default function NewShow() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }

  const [image, setImage] = useState('');
  const [title, setTitle] = useState('');
  const [type, setType] = useState('');
  const [genre, setGenre] = useState('');
  const [des, setDes] = useState('');
  const [episodes] = useState([]);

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

  // TOBOL SAVE
  const saveFilm = () => {
    if (!title || !type || !genre || !image) {
      alert('Gambar, title, type, dan genre wajib diisi');
      return;
    }

    const savedFilm = localStorage.getItem('films');

    const films: Film[] = savedFilm ? JSON.parse(savedFilm) : [];

    const newFilm: Film = {
      id: films.length > 0 ? Math.max(...films.map((film) => film.id)) + 1 : 1,
      title,
      type,
      genre,
      des,
      image,
      episodes,
    };

    localStorage.setItem('films', JSON.stringify([...films, newFilm]));

    navigate('/');
  };

  return (
    <div className="bg-gray-900 text-gray-50 min-h-screen">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-5">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="outline" onClick={handleClick} className="bg-gray-900 font-extrabold text-xl">
            ←
          </Button>
          <h2 className="text-xl sm:text-2xl font-semibold">Add New Show / Movie</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
          <div className="w-full h-80 sm:h-100 lg:h-120 border rounded-lg overflow-hidden relative">
            <label htmlFor="imageUpload" className="cursor-pointer flex flex-col h-full justify-center items-center hover:bg-gray-800 transition">
              <p>
                Upload poster <span className="text-red-600">*</span>
              </p>
              <p className="text-sm text-gray-400">JPG, PNG, WEBP (Max. 2MB)</p>
            </label>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="imageUpload" />
            {image && <img src={image} alt="preview" className="absolute inset-0 w-full h-full object-cover" />}
          </div>
          <div className="flex flex-col gap-5 min-h-0 lg:h-120">
            <div>
              <p className="mb-2">
                Title <span className="text-red-600">*</span>
              </p>
              <input type="text" placeholder="e.g. Attack on Titan" className="border rounded-sm w-full h-10 px-3 hover:bg-gray-800 transition" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <p className="mb-2">
                Type <span className="text-red-600">*</span>
              </p>
              <Select options={options} styles={customStyles} onChange={(selected) => setType(selected?.value ?? '')} />
            </div>
            <div>
              <p className="mb-2">
                Genre <span className="text-red-600">*</span>
              </p>
              <input type="text" placeholder="e.g. Action, Adventure, Fantasy" className="border rounded-sm w-full h-10 px-3 hover:bg-gray-800 transition" value={genre} onChange={(e) => setGenre(e.target.value)} />
            </div>
            <div className="flex flex-col flex-1 min-h-0">
              <p className="mb-2">Description (optional)</p>
              <textarea className="w-full flex-1 min-h-32 p-3 border rounded-sm resize-none hover:bg-gray-800 transition" placeholder="Short description about this show or movie..." value={des} onChange={(e) => setDes(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-8 gap-3">
          <Button variant="outline" onClick={handleClick} className="bg-gray-700">
            Cancel
          </Button>
          <Button variant="outline" onClick={saveFilm} className="bg-purple-600">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
