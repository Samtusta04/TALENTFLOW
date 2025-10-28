import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import JobsBoard from './pages/JobsBoard';
import JobDetail from './pages/JobDetail';
import CandidatesBoard from './pages/CandidatesBoard';
import CandidateProfile from './pages/CandidateProfile';
import Assessments from './pages/Assessments';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<JobsBoard />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/candidates" element={<CandidatesBoard />} />
          <Route path="/candidates/:id" element={<CandidateProfile />} />
          <Route path="/assessments/:jobId" element={<Assessments />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
