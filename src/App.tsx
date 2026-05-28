import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ComparePage } from './pages/ComparePage';
import { GovernoratePage } from './pages/GovernoratePage';
import { ProfilePage } from './pages/ProfilePage';
import ReportsPage from './pages/ReportsPage';
import PartnersPage from './pages/PartnersPage';
import NewsPage from './pages/NewsPage';
import ForumPage from './pages/ForumPage';
import LiveStreamPage from './pages/LiveStreamPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/opportunities/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/governorate/:id" element={<GovernoratePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/partners" element={<PartnersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/forum" element={<ForumPage />} />
          <Route path="/live-streams" element={<LiveStreamPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
