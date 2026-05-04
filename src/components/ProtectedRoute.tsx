import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole: 'admin' | 'employee';
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { user, profile, loading } = useAuth();

  // 1. Agar session load ho raha hai
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600 font-bold tracking-wider">Verifying Session...</p>
        </div>
      </div>
    );
  }

  // 2. Agar user logged in nahi hai
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Agar user hai par Database (Table Editor) mein row nahi hai
  if (!profile) {
    return (
      <div className="h-screen flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-white p-8 rounded-3xl shadow-xl border border-red-100">
          <h1 className="text-2xl font-black text-red-600 mb-2">Profile Missing!</h1>
          <p className="text-slate-500 mb-6">User found in Auth, but no entry in 'profiles' table. Please check Table Editor.</p>
          <button onClick={() => window.location.href='/login'} className="bg-slate-900 text-white px-6 py-2 rounded-xl font-bold">Back to Login</button>
        </div>
      </div>
    );
  }

  // 4. Role mismatch handle karein (Redirect to correct dashboard)
  if (profile.role !== requiredRole) {
    const correctPath = profile.role === 'admin' ? '/admin' : '/dashboard';
    return <Navigate to={correctPath} replace />;
  }

  return <>{children}</>;
};