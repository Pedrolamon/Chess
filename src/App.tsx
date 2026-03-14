import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { DeckPage } from './pages/DeckPage';
import { ShopPage } from './pages/ShopPage';
import { GamePage } from './pages/GamePage';
import { NewGamePage } from './pages/NewGamePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/deck" element={<DeckPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/newgame" element={<NewGamePage/>}/>
      </Routes>
    </BrowserRouter>
  );
}
