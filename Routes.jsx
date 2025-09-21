import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AIAnalysisDashboard from './pages/ai-analysis-dashboard';
import CareerPathwaysExplorer from './pages/career-pathways-explorer';
import CareerAssessment from './pages/career-assessment';
import SkillsDevelopmentCenter from './pages/skills-development-center';
import PersonalDashboard from './pages/personal-dashboard';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIAnalysisDashboard />} />
        <Route path="/ai-analysis-dashboard" element={<AIAnalysisDashboard />} />
        <Route path="/career-pathways-explorer" element={<CareerPathwaysExplorer />} />
        <Route path="/career-assessment" element={<CareerAssessment />} />
        <Route path="/skills-development-center" element={<SkillsDevelopmentCenter />} />
        <Route path="/personal-dashboard" element={<PersonalDashboard />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
