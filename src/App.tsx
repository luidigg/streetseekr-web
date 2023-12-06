import { FC } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import FeedPage from './pages/FeedPage';

const App: FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Rota de fallback */}
        <Route path="*" element={<FeedPage />} />
      </Routes>
    </Router>
  );
};

export default App;