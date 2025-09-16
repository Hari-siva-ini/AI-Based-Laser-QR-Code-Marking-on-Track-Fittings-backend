import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import FooterNav from "./components/FooterNav";
import Sidebar from "./components/sidebar.jsx";
import QRForm from "./components/QRForm";
import DetailsPage from "./components/DetailsPage";
import Inventory from "./components/Inventory";
import AIAnalysis from "./components/AIAnalysis";
import Database from "./components/Database";
import LoginPage from "./components/LoginPage";
import GoogleTranslate from "./components/GoogleTranslate"; 

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="flex min-h-screen bg-gradient-to-r from-gray-200 via-gray-200 to-gray-200 text-white">

        {/* Main Content */}
        <main className="flex-1 p-8 overflow-y-auto">
          <Routes>
            {/* Login Page (always accessible) */}
            <Route
              path="/login"
              element={<LoginPage setIsAuthenticated={setIsAuthenticated} />}
            />

            {/* Protected Routes */}
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <>
                    <h1 className="text-3xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent">
                      QR Code Generator
                    </h1>
                    <QRForm />
                  </>
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/details"
              element={isAuthenticated ? <DetailsPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/inventory"
              element={isAuthenticated ? <Inventory /> : <Navigate to="/login" />}
            />
            <Route
              path="/ai-analysis"
              element={isAuthenticated ? <AIAnalysis /> : <Navigate to="/login" />}
            />
            <Route
              path="/database"
              element={isAuthenticated ? <Database /> : <Navigate to="/login" />}
            />
          </Routes>
        </main>
        <Sidebar />
          {/* <GoogleTranslate /> */}
        <FooterNav />
      </div>
    </Router>
  );
}

export default App;
