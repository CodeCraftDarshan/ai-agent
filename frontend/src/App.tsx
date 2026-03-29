import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ComplaintInput from './pages/ComplaintInput';
import ClusterView from './pages/ClusterView';
import BatchLinkage from './pages/BatchLinkage';
import ReasoningTimeline from './pages/ReasoningTimeline';
import EscalationReport from './pages/EscalationReport';
import { FloatingChatWidget } from './components/FloatingChatWidget';

export default function App() {
  const productContext = {
    name: 'AI Support Analytics',
    description: 'Advanced AI-powered root cause analysis and escalation system.',
    price: 'Enterprise Tier',
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/complaints" element={<ComplaintInput />} />
            <Route path="/clusters" element={<ClusterView />} />
            <Route path="/batches" element={<BatchLinkage />} />
            <Route path="/reasoning" element={<ReasoningTimeline />} />
            <Route path="/escalation" element={<EscalationReport />} />
          </Route>
        </Routes>
      </BrowserRouter>
      
      {/* Global Floating Chat Widget */}
      <FloatingChatWidget productContext={productContext} />
    </>
  );
}
