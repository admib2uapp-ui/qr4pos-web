/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { UtmTracker } from "./lib/utm";
import { SeoHead } from "./components/SeoHead";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SegmentPage from "./pages/SegmentPage";
import {
  AboutPage,
  BlogPage,
  CaseStudiesPage,
  PricingPage,
  RefundPolicyPage,
} from "./pages/TrustPages";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <SeoHead />
        <UtmTracker />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<LoginPage />} />
          <Route path="/online-sellers" element={<SegmentPage segment="online-sellers" />} />
          <Route path="/retail" element={<SegmentPage segment="retail" />} />
          <Route path="/pos" element={<SegmentPage segment="pos" />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
