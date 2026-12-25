import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Film } from '@/types/Film';
import { Button } from '@/components/ui/button';

export default function EditEpisode() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }

  const { filmId, episodeId } = useParams();

  const [epsNum, setEpsNum] = useState('');
  const [epsTit, setEpsTit] = useState('');
  const [platform, setPlatform] = useState('');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState(false);
  const [season, setSeason] = useState('');

  const savedFilm = localStorage.getItem('films');
  const films: Film[] = savedFilm ? JSON.parse(savedFilm) : [];

  useEffect(() => {
    const film = films.find((film) => film.id === Number(filmId));

    const epis = film?.episodes.find((epis) => epis.id === Number(episodeId));

    if (!epis) {
      navigate('/');
      return;
    }

    setEpsNum(epis.epsNum);
    setEpsTit(epis.epsTit);
    setPlatform(epis.platform);
    setLink(epis.link);
    setStatus(epis.status);
    setSeason(epis.season);
  }, [filmId, episodeId, navigate]);

  const updateEpis = () => {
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
                    platform,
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
    <div className="flex flex-col items-center">
      <div className="flex">
        <Button onClick={handleClick}>←</Button>
        <h1>Add Episode</h1>
      </div>
      <div className="">
        <p>
          Episode Number <span className="text-red-600">*</span>
        </p>
        <input
          type="text"
          className="border"
          value={epsNum}
          onChange={(e) => {
            if (!/^[0-9]*$/.test(e.target.value) || e.target.value === '0') {
              alert('Masukkan angka yang benar');
            } else {
              setEpsNum(e.target.value);
            }
          }}
        />
        <p>
          Episode Title <span className="text-red-600">*</span>
        </p>
        <input type="text" className="border" value={epsTit} onChange={(e) => setEpsTit(e.target.value)} />
        <p>
          Platform (Youtube/Netflix/Others)<span className="text-red-600">*</span>
        </p>
        <input type="text" className="border" value={platform} onChange={(e) => setPlatform(e.target.value)} />
        <p>
          Link (Youtube/Netflix/Others) <span className="text-red-600">*</span>
        </p>
        <input type="text" className="border" value={link} onChange={(e) => setLink(e.target.value)} />
        <p>
          Season <span className="text-red-600">*</span>
        </p>
        <input
          type="text"
          className="border"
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
      <div className="">
        <p>Status</p>
        <div className="">
          <label>
            <input type="radio" checked={status === true} onChange={() => setStatus(true)} />
            Watched
          </label>
          <label>
            <input type="radio" checked={status === false} onChange={() => setStatus(false)} />
            Not Watched
          </label>
        </div>
      </div>
      <div className="">
        <Button onClick={updateEpis}>Save Episode</Button>
      </div>
    </div>
  );
}
