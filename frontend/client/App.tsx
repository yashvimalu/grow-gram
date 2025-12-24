import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import EnterpriseDashboard from "./pages/EnterpriseDashboard";
import Match from "./pages/Match";
import Transaction from "./pages/Transaction";
import InvestmentRecommendations from "./pages/InvestmentRecommendations";
import Portfolio from "./pages/Portfolio";
import PlaceholderPage from "./components/PlaceholderPage";
import NotFound from "./pages/NotFound";
import AIRecommendations from "./pages/AIRecommendations";
import ExploreOptions from "./pages/ExploreOptions"

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/enterprise-dashboard" element={<EnterpriseDashboard />} />
          
          {/* Individual User Routes */}
          <Route path="/match" element={<Match />} />
          <Route path="/transaction/:type/:id" element={<Transaction />} />
          <Route path="/investment" element={<InvestmentRecommendations />} />
          <Route path="/aiRecommendations" element={<AIRecommendations />} />
          <Route path="/explore" element={<ExploreOptions />} />
          <Route path="/investment-recommendations" element={<InvestmentRecommendations />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/transactions" element={
            <PlaceholderPage 
              title="Transaction History" 
              description="View all your green credit transactions"
              backTo="/dashboard"
              backLabel="Back to Dashboard"
            />
          } />
          <Route path="/vendor/:id" element={
            <PlaceholderPage 
              title="Vendor Details" 
              description="View vendor information and make transactions"
              backTo="/dashboard"
              backLabel="Back to Dashboard"
            />
          } />
          
          {/* Enterprise Routes */}
          <Route path="/vendor-match" element={
            <PlaceholderPage 
              title="Vendor Matching" 
              description="Find vendors that match your enterprise needs"
              backTo="/enterprise-dashboard"
              backLabel="Back to Enterprise Dashboard"
            />
          } />
          <Route path="/enterprise-investment" element={
            <PlaceholderPage 
              title="Enterprise Investment Plans" 
              description="Investment opportunities for your vendors"
              backTo="/enterprise-dashboard"
              backLabel="Back to Enterprise Dashboard"
            />
          } />
          <Route path="/enterprise-transactions" element={
            <PlaceholderPage 
              title="Enterprise Transactions" 
              description="View all enterprise vendor transactions"
              backTo="/enterprise-dashboard"
              backLabel="Back to Enterprise Dashboard"
            />
          } />
          <Route path="/sustainability-report" element={
            <PlaceholderPage 
              title="Sustainability Report" 
              description="Track your enterprise's environmental impact"
              backTo="/enterprise-dashboard"
              backLabel="Back to Enterprise Dashboard"
            />
          } />
          
          {/* Shared Routes */}
          <Route path="/register" element={
            <PlaceholderPage 
              title="Registration" 
              description="Create a new account for individuals or enterprises"
              backTo="/login"
              backLabel="Back to Login"
            />
          } />
          
          {/* Catch-all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
