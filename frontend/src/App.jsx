import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import SchemesPage from './pages/SchemesPage';
import SchemeDetailPage from './pages/SchemeDetailPage';
import ServicesPage from './pages/ServicesPage';
import AudienceHubPage from './pages/AudienceHubPage';
import AiAssistantPage from './pages/AiAssistantPage';
import InfoPage from './pages/InfoPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-surface text-slate-900">
          <Header />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/schemes" element={<SchemesPage />} />
              <Route path="/schemes/:slug" element={<SchemeDetailPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/students" element={<AudienceHubPage hub="students" />} />
              <Route path="/farmers" element={<AudienceHubPage hub="farmers" />} />
              <Route path="/jobs" element={<AudienceHubPage hub="jobs" />} />
              <Route path="/ai-assistant" element={<AiAssistantPage />} />
              <Route path="/about" element={<InfoPage page="about" />} />
              <Route path="/contact" element={<InfoPage page="contact" />} />
              <Route path="/privacy-policy" element={<InfoPage page="privacy" />} />
              <Route path="/disclaimer" element={<InfoPage page="disclaimer" />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
