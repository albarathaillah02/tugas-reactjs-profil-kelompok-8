import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MuhammadAlbarAthaillah from './pages/MuhammadAlbarAthaillah';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/muhammad-albar-athaillah" element={<MuhammadAlbarAthaillah />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
