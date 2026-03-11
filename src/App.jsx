import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import FacilityDetail from './pages/FacilityDetail';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/facility/:id" element={<FacilityDetail />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
