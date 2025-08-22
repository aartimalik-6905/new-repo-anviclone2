import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserContext, UserProvider } from './context/UserContext';

// Import all your components
import VoiceHandler from './components/VoiceHandler'; // <-- FIX THIS LINE
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import HomePage from './pages/HomePage';
import SettingsPage from './pages/SettingsPage';
import SosPage from './pages/SosPage';

const AppContent = () => {
  const { user } = useContext(UserContext);

  return (
    <>
      {user && <VoiceHandler />} {/* <-- THIS LINE IS NOW CORRECT */}
      
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={user ? <ProfilePage /> : <Navigate to="/login" />} />
        
        <Route path="/home" element={user ? <HomePage /> : <Navigate to="/login" />} /> 
        <Route path="/settings" element={user ? <SettingsPage /> : <Navigate to="/login" />} /> 
        <Route path="/sos" element={user ? <SosPage /> : <Navigate to="/login" />} /> 
        
        <Route path="*" element={<Navigate to={user ? "/home" : "/login"} />} />
      </Routes>
    </>
  );
};

function App() {
  return (
    <UserProvider>
      <Router>
        <AppContent />
      </Router>
    </UserProvider>
  );
}

export default App;