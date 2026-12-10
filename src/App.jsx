import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ExpensesPage from './pages/ExpensesPage';
import AnalyticsPage from './pages/AnalyticsPage';

const ProtectedRoute = ({ children }) => {
  const { isAuth } = useAppContext();
  return isAuth ? children : <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  const { isAuth } = useAppContext();
  return (
    <Routes>
      <Route
        path="/login"
        element={isAuth ? <Navigate to="/expenses" replace /> : <LoginPage />}
      />
      <Route
        path="/register"
        element={isAuth ? <Navigate to="/expenses" replace /> : <RegisterPage />}
      />
      <Route
        path="/expenses"
        element={<ProtectedRoute><ExpensesPage /></ProtectedRoute>}
      />
      <Route
        path="/analytics"
        element={<ProtectedRoute><AnalyticsPage /></ProtectedRoute>}
      />
      <Route path="/" element={<Navigate to="/expenses" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;