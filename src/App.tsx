import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import NewShow from './pages/NewShow';
import ShowDetails from './pages/ShowDetails';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newshow" element={<NewShow />} />
          <Route path="/showdetails" element={<ShowDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
