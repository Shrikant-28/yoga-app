import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IonLoading } from '@ionic/react'; // For loading indicator

interface ProtectedRouteProps extends RouteProps {
  // You can add any additional props specific to your protected route here
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, ...rest }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    // Show a loading spinner while checking auth status
    return <IonLoading isOpen={true} message="Authenticating..." spinner="circles" />;
  }

  return (
    <Route
      {...rest}
      render={({ location }) =>
        isAuthenticated ? (
          children
        ) : (
          <Redirect
            to={{
              pathname: "/login",
              state: { from: location } // Pass current location to redirect back after login
            }}
          />
        )
      }
    />
  );
};

export default ProtectedRoute;
