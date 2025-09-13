// App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSession, useUser } from '@clerk/clerk-react';

import Home from './pages/Dashboard/Home';
import Income from './pages/Dashboard/Income';
import Expense from './pages/Dashboard/Expense';
import Login from './pages/Auth/Login';
import SignUpPage from './pages/Auth/SignUp';
import { Toaster } from 'react-hot-toast';


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* Root redirect */}
          <Route path="/" element={<Root />} />

          {/* Auth Pages */}
          <Route path="/login/*" element={<Login />} />
          <Route path="/sign-up/*" element={<SignUpPage />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={<Protected><Home /></Protected>} />
          <Route path="/income" element={<Protected><Income /></Protected>} />
          <Route path="/expense" element={<Protected><Expense /></Protected>} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />
    </>
  );
}

export default App;

// Root redirect
const Root = () => {
  const { isSignedIn, isLoaded } = useUser();
  if (!isLoaded) return null;
  return isSignedIn ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
};

// Protected wrapper
const Protected = ({ children }) => {
  const { isSignedIn, isLoaded } = useUser();
  if (!isLoaded) return null;
  if (!isSignedIn) return <Navigate to="/login" replace />;
  return children;
};
