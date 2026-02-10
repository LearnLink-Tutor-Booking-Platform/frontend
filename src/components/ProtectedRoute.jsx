import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ user, allowedRoles, redirectPath = '/parent-login', children }) => {
    if (!user) {
        return <Navigate to={redirectPath} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect authenticated users to their appropriate dashboard if they try to access unauthorized routes
        if (user.role === 'admin') return <Navigate to="/admin" replace />;
        if (user.role === 'parent') return <Navigate to="/parent-dashboard" replace />;
        if (user.role === 'tutor') return <Navigate to="/tutor-dashboard" replace />;
        return <Navigate to="/" replace />;
    }

    return children ? children : <Outlet />;
};

export default ProtectedRoute;
