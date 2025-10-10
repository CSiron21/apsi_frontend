import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Visuals from './Visuals';
import Guide from './Guide';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/visuals" element={<Visuals />} />
        <Route path="/guide" element={<Guide />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;