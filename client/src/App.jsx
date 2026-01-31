import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './auth/Login';
import ProblemList from './admin/ProblemList';
import ProblemForm from './admin/ProblemForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/admin/problems" replace />} />
          <Route
            path="/admin/problems"
            element={
              <ProtectedRoute>
                <ProblemList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/problems/create"
            element={
              <ProtectedRoute>
                <ProblemForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/problems/:id/edit"
            element={
              <ProtectedRoute>
                <ProblemForm />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/admin/problems" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
