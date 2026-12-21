import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Select from 'react-select';

const options = [
  { value: 'TV Series', label: 'TV Series' },
  { value: 'Movie', label: 'Movie' },
];

export default function NewShow() {
  const navigate = useNavigate();
  function handleClick() {
    navigate('/');
  }

  return (
    <div className="mx-100">
      <div className="flex gap-3 ">
        <Button onClick={handleClick}>←</Button>
        <h2>Add New Show / Movie</h2>
      </div>
      <div className="grid grid-flow-col grid-rows-3 gap-4">
        <div className="w-80 h-120 border rounded-lg row-span-3"></div>
        <div className="">
          <p>
            Title <span className="text-red-600">*</span>
          </p>
          <input type="text" placeholder="e.g. Attack on Titan" className="border rounded-sm" />
        </div>
        <div>
          <p>
            Type <span className="text-red-600">*</span>
          </p>
          <Select options={options}></Select>
        </div>
        <div>
          <p>
            Type <span className="text-red-600">*</span>
          </p>
          <textarea name="" id="" className="border"></textarea>
        </div>
      </div>
    </div>
  );
}
