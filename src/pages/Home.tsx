import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/NewShow');
  }

  return (
    <div className="">
      <div className="flex justify-self-center py-4 gap-10">
        <h1>MyWatch</h1>
        <input type="text" placeholder="Search my watchlist" className="border rounded-lg"></input>
        <Button onClick={handleClick}>+ Add New</Button>
      </div>
      <div className="mx-80">
        <h2>My Watchlist</h2>
        <div className="w-full h-150 rounded-lg border mt-3"></div>
      </div>
    </div>
  );
}
