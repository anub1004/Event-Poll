import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Layout/Navbar';
import PrivateRoute from './components/Layout/PrivateRoute';
   import LandingPage from "./components/LandingPage/Landingpage";

// Pages
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import Dashboard from './components/Dashboard/Dashboard';
import CreateEvent from './components/Events/CreateEvent';
import EventDetails from './components/Events/EventDetails';
import EditEvent from './components/Events/EditEvent';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
           <Routes>
              {/* Public Routes */}
           

<Route path="/" element={<LandingPage />} />

              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            
            {/* App Layout for authenticated routes */}
  /*          <Route path="/" element={
              <>
                <Navbar />
                <main className="max-w-7xl mx-auto px-4 py-8">
                  <Routes>
                    {/* Private Routes */ }
                    <Route
                      path="/dashboard"
                      element={
                        <PrivateRoute>
                          <Dashboard />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/events/create"
                      element={
                        <PrivateRoute>
                          <CreateEvent />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/events/:id"
                      element={
                        <PrivateRoute>
                          <EventDetails />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="/events/:id/edit"
                      element={
                        <PrivateRoute>
                          <EditEvent />
                        </PrivateRoute>
                      }
                    />

                    {/* Redirect root to dashboard if logged in, else to login */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />

                    {/* Catch-all 404 */}
                    <Route path="*" element={<p className="text-center text-red-600">404 - Page Not Found</p>} />
                  </Routes>
                </main>
              </>
            } />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

