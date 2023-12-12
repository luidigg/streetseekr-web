import { FC } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import FeedPage from './pages/FeedPage';
import TermsOfService from './pages/terms';
import PrivacyPolicy from './pages/privacy';

const App: FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<FeedPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/use-terms" element={<TermsOfService />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        {/* Rota de fallback */}
        <Route path="*" element={<FeedPage />} />
      </Routes>
    </Router>
  );
};

export default App;