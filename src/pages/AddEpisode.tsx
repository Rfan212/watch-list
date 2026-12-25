import { Button } from '@/components/ui/button';
import { useState } from 'react';
import type { Film, Epis } from '@/types/Film';
import { useNavigate, useParams } from 'react-router-dom';

export default function AddEpisode() {
  const { id } = useParams();
  const navigate = useNavigate();
  function handleClick() {
    navigate('/showdetails');
  }

  const [epsNum, setEpsNum] = useState('');
  const [epsTit, setEpsTit] = useState('');
  const [platform, setPlatform] = useState('');
  const [link, setLink] = useState('');
  const [status, setStatus] = useState(false);
  const [season, setSeason] = useState('');

  //   TOMBOL SAVE
  const saveEps = (filmId: number) => {
    const savedEpis = localStorage.getItem('films');
    const episod: Film[] = savedEpis ? JSON.parse(savedEpis) : [];

    const newEpis: Epis = {
      id: Date.now(),
      epsNum,
      epsTit,
      platform,
      link,
      status,
      season,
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
        <Button onClick={() => saveEps(Number(id))}>Save Episode</Button>
      </div>
    </div>
  );
}
