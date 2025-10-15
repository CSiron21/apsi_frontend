import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './services/ProtectedRoute';
import Login from './pages/Login/Login';
import Register from './pages/Register/Register';
import Home from './pages/Home/Home';
import Visuals from './pages/Visuals/Visuals';
import Guide from './pages/Guide/Guide';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={ 
          <ProtectedRoute>
            <Register />
          </ProtectedRoute>
          } />

        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>} />

        <Route path="/visuals" element={
          <ProtectedRoute>
            <Visuals />
          </ProtectedRoute>} />

        <Route path="/guide" element={
          <ProtectedRoute>
            <Guide />
          </ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;