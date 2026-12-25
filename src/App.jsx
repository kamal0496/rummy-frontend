import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import GamesListPage from './pages/GamesListPage.jsx';
import CreateGamePage from './pages/CreateGamePage.jsx';
import GamePage from './pages/GamePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<GamesListPage />} />
        <Route path="games/new" element={<CreateGamePage />} />
        <Route path="games/:gameId" element={<GamePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}