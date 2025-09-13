import { IonRouterOutlet, IonSpinner } from '@ionic/react';
import { Route, Redirect } from 'react-router-dom';
import React, { lazy, Suspense } from 'react';

// Lazy load components for better performance
const Login = lazy(() => import('../pages/Login'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Training = lazy(() => import('../pages/Training/Training'));
const HealthTips = lazy(() => import('../pages/HealthTips/HealthTips'));
const Goals = lazy(() => import('../pages/Goals/Goals'));
const Profile = lazy(() => import('../pages/Profile/Profile'));

// Loading component
const LoadingSpinner: React.FC = () => (
  <div className="loading-spinner">
    <IonSpinner name="crescent" />
  </div>
);

const AppRoutes: React.FC = () => (
  <IonRouterOutlet>
    <Suspense fallback={<LoadingSpinner />}>
      {/* Authentication Routes */}
      <Route exact path="/login" render={() => <Login />} />

      {/* Main Routes */}
      <Route exact path="/dashboard" render={() => <Dashboard />} />
      <Route exact path="/training" render={() => <Training />} />
      <Route exact path="/healthtips" render={() => <HealthTips />} />
      <Route exact path="/goals" render={() => <Goals />} />
      <Route exact path="/profile" render={() => <Profile />} />

      {/* Default Redirect */}
      <Route exact path="/" render={() => <Redirect to="/dashboard" />} />
    </Suspense>
  </IonRouterOutlet>
);

export default AppRoutes;
