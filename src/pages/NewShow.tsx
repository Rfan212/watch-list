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
  }),
  option: (provided: any, state: any) => ({
    ...provided,
    color: state.isSelected ? 'black' : 'grey',
    backgroundColor: state.isSelected ? 'Lightgrey' : 'White',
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
    if (!title || !type || !image) {
      alert('Gambar, title, dan type wajib diisi');
      return;
    }

    const savedFilm = localStorage.getItem('films');

    const films: Film[] = savedFilm ? JSON.parse(savedFilm) : [];

    const newFilm: Film = {
      id: films.length > 0 ? Math.max(...films.map((film) => film.id)) + 1 : 1,
      title,
      type,
      des,
      image,
      episodes,
    };

    localStorage.setItem('films', JSON.stringify([...films, newFilm]));

    navigate('/');
  };

  return (
    <div className="bg-gray-900 text-gray-50">
      <div className="mx-30 h-screen">
        <div className="flex gap-10 py-5 ">
          <Button variant="outline" onClick={handleClick} className="bg-purple-600">
            ←
          </Button>
          <h2 className="text-2xl">Add New Show / Movie</h2>
        </div>
        <div className="grid grid-flow-col grid-rows-4 grid-cols-2 gap-10 h-100">
          <div className="w-full h-100 border rounded-lg row-span-4 overflow-hidden relative">
            <label htmlFor="imageUpload" className="cursor-pointer flex flex-col h-full justify-center items-center">
              <p>
                Upload poster <span className="text-red-600">*</span>
              </p>
              <p>JPG, PNG, WEBP (Max. 2MB)</p>
            </label>
            <input type="file" accept="image/*" onChange={handleUpload} className="hidden" id="imageUpload" />
            {image && <img src={image} alt="preview" width="150" className="absolute inset-0 w-full h-full object-cover" />}
          </div>
          <div className="">
            <p>
              Title <span className="text-red-600">*</span>
            </p>
            <input type="text" placeholder="e.g. Attack on Titan" className="border rounded-sm w-full h-10 ps-3" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <p>
              Type <span className="text-red-600">*</span>
            </p>
            <Select options={options} styles={customStyles} onChange={(selected) => setType(selected?.value ?? '')}></Select>
          </div>
          <div className="row-span-2 flex flex-col min-h-0">
            <p>Description (optional)</p>
            <textarea name="" id="" className="border rounded-sm w-full flex-2 min-h-0 resize-none p-3" placeholder="Short description about this show or movie..." value={des} onChange={(e) => setDes(e.target.value)}></textarea>
          </div>
        </div>
        <div className="flex justify-end mt-10 gap-5">
          <Button variant="outline" onClick={handleClick} className="bg-purple-600">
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
