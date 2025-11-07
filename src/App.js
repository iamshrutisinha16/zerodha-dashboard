import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Topbar from "./components/Topbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import Portfolio from "./pages/Portfolio";
import Settings from "./pages/Settings";
import Bids from "./pages/Bids";
import Funds from "./pages/Funds";
import AccountOverview from "./components/AccountOverview";

function App() {
  return (
    <Router>
      <Topbar />
      <div className="app-body">
        <Sidebar />
        <div className="main-panel">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/bids" element={<Bids />} />
            <Route path="/funds" element={<Funds />} />
             <Route path="/accountoverview" element={<AccountOverview />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
