import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loading from '../Common/Loading';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // Show loading spinner or placeholder
    return <Loading />;
  }

  // If user is authenticated, render children
  // Otherwise, redirect to login page
  return user ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
