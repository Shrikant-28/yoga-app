import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// Define the shape of our authentication context
interface AuthContextType {
  isAuthenticated: boolean;
  user: { email: string } | null;
  login: (email: string, token: string) => void;
  logout: () => void;
  loading: boolean; // To indicate if auth state is being loaded/checked
}

// Create the context with default values
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// AuthProvider component to wrap your application
export const AuthProvider: React.FC = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(true); // Start as loading

  // On initial load, check for stored authentication token
  useEffect(() => {
    const checkAuth = async () => {
      // Simulate checking a token from localStorage or an API call
      const storedToken = localStorage.getItem('authToken');
      const storedEmail = localStorage.getItem('userEmail');

      if (storedToken && storedEmail) {
        // In a real app, you'd validate this token with your backend
        // For this example, we'll assume it's valid if present
        setIsAuthenticated(true);
        setUser({ email: storedEmail });
      }
      setLoading(false); // Auth check is complete
    };

    checkAuth();
  }, []); // Run only once on component mount

  // Function to handle user login
  const login = (email: string, token: string) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userEmail', email);
    setIsAuthenticated(true);
    setUser({ email });

  };

  // Function to handle user logout
  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userEmail');
    setIsAuthenticated(false);
    setUser(null);

  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily consume the AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
