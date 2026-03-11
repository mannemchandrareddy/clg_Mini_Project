import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { Toaster } from 'react-hot-toast';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Login from './pages/Login';
import Register from './pages/Register';
import ChildRegister from './pages/ChildRegister';
import ChildScanPage from './pages/ChildScanPage';
import LostChildAlert from './pages/LostChildAlert';
import AdminDashboard from './pages/AdminDashboard';
import VolunteerDashboard from './pages/VolunteerDashboard';
import BusinessDashboard from './pages/BusinessDashboard';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import NotFound from './pages/NotFound';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#ffffff',
                color: '#1a1a2e',
                border: '1px solid #eee4db',
                borderRadius: '12px',
                boxShadow: '0 8px 32px rgba(26,26,46,0.1)'
              }
            }}
          />
          <Routes>
            <Route element={<Layout />}>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/child/:id" element={<ChildScanPage />} />

              {/* Protected routes */}
              <Route path="/register-child" element={
                <ProtectedRoute roles={['volunteer', 'parent', 'super_admin']}>
                  <ChildRegister />
                </ProtectedRoute>
              } />
              <Route path="/lost-children" element={
                <ProtectedRoute roles={['volunteer', 'super_admin']}>
                  <LostChildAlert />
                </ProtectedRoute>
              } />
              <Route path="/admin" element={
                <ProtectedRoute roles={['super_admin']}>
                  <AdminDashboard />
                </ProtectedRoute>
              } />
              <Route path="/volunteer" element={
                <ProtectedRoute roles={['volunteer', 'parent', 'super_admin']}>
                  <VolunteerDashboard />
                </ProtectedRoute>
              } />
              <Route path="/business" element={
                <ProtectedRoute roles={['business_owner', 'super_admin']}>
                  <BusinessDashboard />
                </ProtectedRoute>
              } />
              <Route path="/analytics" element={
                <ProtectedRoute roles={['super_admin']}>
                  <AnalyticsDashboard />
                </ProtectedRoute>
              } />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
