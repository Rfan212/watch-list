import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import NewShow from './pages/NewShow';

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/newshow" element={<NewShow />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
