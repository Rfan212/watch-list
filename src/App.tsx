import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import NewShow from './pages/NewShow';
import ShowDetails from './pages/ShowDetails';
import AddEpisode from './pages/AddEpisode';
import TheShowDetails from './pages/TheShowDetails';
import EditShow from './pages/EditShow';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newshow" element={<NewShow />} />
          <Route path="/showdetails" element={<ShowDetails />} />
          <Route path="/addepisode/:id" element={<AddEpisode />} />
          <Route path="/film/:id" element={<TheShowDetails />} />
          <Route path="/edit-film/:id" element={<EditShow />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
