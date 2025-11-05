import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import SettingsPage from './pages/SettingsPage';
import TermsAndConditions from './pages/TermsAndConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import FAQs from './pages/FAQs';
import { ProtectedRoute, GuestRoute } from './middleware';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/login" element={<GuestRoute><LoginPage /> </GuestRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Layout><Dashboard /></Layout> </ProtectedRoute> } />
        <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />
        <Route path="/terms" element={<Layout><TermsAndConditions /></Layout>} />
        <Route path="/privacy" element={<Layout><PrivacyPolicy /></Layout>} />
        <Route path="/faqs" element={<Layout><FAQs /></Layout>} />
        <Route path="*" element={<div style={{ padding: 40, textAlign: "center" }}>404 - Page not found</div>} />
      </Routes>
    </Router>
  );
};

export default App;
