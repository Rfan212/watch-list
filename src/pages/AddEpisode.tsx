import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { Film, Epis } from '@/types/Film';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddEpisode() {
  const { id } = useParams();
  const navigate = useNavigate();
  function handleClick() {
    navigate(`/film/${id}`);
  }

  const savedFilms = localStorage.getItem('films');
  const films: Film[] = savedFilms ? JSON.parse(savedFilms) : [];

  const film = films.find((item) => item.id === Number(id));

  const [epsNum, setEpsNum] = useState('');
  const [epsTit, setEpsTit] = useState('');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState(false);
  const [season, setSeason] = useState('');

  //   TOMBOL SAVE
  const saveEps = (filmId: number) => {
    if (!epsNum || !epsTit || !link) {
      alert('Semua wajib diisi');
      return;
    }

    if (film?.type === 'TV Series' && !season.trim()) {
      alert('Season wajib diisi');
      return;
    }

    const savedEpis = localStorage.getItem('films');
    const episod: Film[] = savedEpis ? JSON.parse(savedEpis) : [];

    const newEpis: Epis = {
      id: Date.now(),
      epsNum,
      epsTit,
      link,
      status,
      season: film?.type === 'TV Series' ? season : '',
    };

    const updatedEpisode = episod.map((film) =>
      film.id === filmId
        ? {
            ...film,
            episodes: [...(film.episodes ?? []), newEpis],
          }
        : film,
    );

    localStorage.setItem('films', JSON.stringify(updatedEpisode));

    navigate(`/film/${id}`);
  };
  return (
    <div className="min-h-screen bg-gray-900 text-gray-50">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" onClick={handleClick} className="bg-gray-900 font-extrabold text-xl">
            ←
          </Button>
          <h1 className="text-xl sm:text-2xl font-semibold">Add Episode</h1>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <div>
            <p className="mb-2">
              Episode Number <span className="text-red-600">*</span>
            </p>
            <input
              type="text"
              className="border rounded-lg w-full h-10 px-3 bg-gray-800 hover:bg-gray-900 transition"
              placeholder="e.g. 1"
              value={epsNum}
              onChange={(e) => {
                if (!/^[0-9]*$/.test(e.target.value) || e.target.value === '0') {
                  alert('Masukkan angka yang benar');
                } else {
                  setEpsNum(e.target.value);
                }
              }}
            />
          </div>
          <div>
            <p className="mb-2">
              Episode Title <span className="text-red-600">*</span>
            </p>
            <input type="text" className="border rounded-lg w-full h-10 px-3 bg-gray-800 hover:bg-gray-900 transition" placeholder="e.g. The Flame Hashira Kyojuro Rengoku" value={epsTit} onChange={(e) => setEpsTit(e.target.value)} />
          </div>
          <div>
            <p className="mb-2">
              Link (Youtube/Netflix/Others) <span className="text-red-600">*</span>
            </p>
            <input type="text" className="border rounded-lg w-full h-10 px-3 bg-gray-800 hover:bg-gray-900 transition" placeholder="https://www.youtube.com/watch?v=" value={link} onChange={(e) => setLink(e.target.value)} />
          </div>
          {film?.type === 'TV Series' && (
            <div>
              <p className="mb-2">
                Season <span className="text-red-600">*</span>
              </p>
              <input
                type="text"
                placeholder="e.g. 1"
                className="border rounded-sm w-full h-10 px-3 bg-gray-800 hover:bg-gray-900 transition"
                value={season}
                onChange={(e) => {
                  if (!/^[0-9]*$/.test(e.target.value) || e.target.value === '0') {
                    alert('Masukkan angka yang benar');
                  } else {
                    setSeason(e.target.value);
                  }
                }}
              />
            </div>
          )}
        </div>
        <div className="mt-6">
          <p className="mb-3">
            Status <span className="text-red-600">*</span>
          </p>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={status === true} onChange={() => setStatus(true)} className="accent-purple-600" />
              Watched
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="radio" checked={status === false} onChange={() => setStatus(false)} className="accent-purple-600" />
              Not Watched
            </label>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-8">
          <Button onClick={handleClick} variant="outline" className="bg-gray-700 text-white w-18">
            Cancel
          </Button>
          <Button onClick={() => saveEps(Number(id))} variant="outline" className="bg-purple-600 w-18">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
