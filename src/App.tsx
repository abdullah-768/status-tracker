import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Login from './pages/Login';
import SubmitStatus from './pages/SubmitStatus';
import WeeklyView from './pages/WeeklyView';
import Profile from './pages/Profile';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/status/submit" replace />} />
            <Route path="/status/submit" element={<SubmitStatus />} />
            <Route path="/status/week/:statusDate" element={<WeeklyView />} />
            <Route path="/status/week" element={<WeeklyView />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
