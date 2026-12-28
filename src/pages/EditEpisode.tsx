import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Film } from '@/types/Film';
import { Button } from '@/components/ui/button';

export default function EditEpisode() {
  const navigate = useNavigate();
  function handleClick() {
    navigate(`/film/${filmId}`);
  }

  const { filmId, episodeId } = useParams();

  const [epsNum, setEpsNum] = useState('');
  const [epsTit, setEpsTit] = useState('');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState(false);
  const [season, setSeason] = useState('');

  const savedFilm = localStorage.getItem('films');
  const films: Film[] = savedFilm ? JSON.parse(savedFilm) : [];

  const film = films.find((film) => film.id === Number(filmId));

  useEffect(() => {
    const epis = film?.episodes.find((epis) => epis.id === Number(episodeId));

    if (!epis) {
      navigate('/');
      return;
    }

    setEpsNum(epis.epsNum);
    setEpsTit(epis.epsTit);
    setLink(epis.link);
    setStatus(epis.status);
    setSeason(epis.season);
  }, [filmId, episodeId, navigate]);

  const updateEpis = () => {
    if (!epsNum || !epsTit || !link) {
      alert('Semua wajib diisi');
      return;
    }

    if (film?.type === 'TV Series' && !season.trim()) {
      alert('Season wajib diisi');
      return;
    }

    const updatedEpis = films.map((film) =>
      film.id === Number(filmId)
        ? {
            ...film,
            episodes: film.episodes.map((epis) =>
              epis.id === Number(episodeId)
                ? {
                    ...epis,
                    epsNum,
                    epsTit,
                    link,
                    status,
                    season,
                  }
                : epis,
            ),
          }
        : film,
    );
    localStorage.setItem('films', JSON.stringify(updatedEpis));
    navigate(`/film/${filmId}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-50">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" className="bg-gray-900 font-extrabold text-xl" onClick={handleClick}>
            ←
          </Button>
          <h1 className="text-xl sm:text-2xl font-semibold">Edit Episode</h1>
        </div>
        <div className="grid grid-cols-1 gap-5">
          <div>
            <p className="mb-2">
              Episode Number <span className="text-red-600">*</span>
            </p>
            <input
              type="text"
              className="border rounded-lg w-full h-10 px-3 bg-gray-800 text-gray-50 hover:bg-gray-900 transition"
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
            <input type="text" className="border rounded-lg w-full h-10 px-3 bg-gray-800 text-gray-50 hover:bg-gray-900 transition" value={epsTit} onChange={(e) => setEpsTit(e.target.value)} />
          </div>
          <div>
            <p className="mb-2">
              Link (Youtube/Netflix/Others) <span className="text-red-600">*</span>
            </p>
            <input type="text" className="border rounded-lg w-full h-10 px-3 bg-gray-800 text-gray-50 hover:bg-gray-900 transition" value={link} onChange={(e) => setLink(e.target.value)} />
          </div>
          <div>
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
          <Button onClick={updateEpis} variant="outline" className="bg-purple-600 text-white w-18">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
}
