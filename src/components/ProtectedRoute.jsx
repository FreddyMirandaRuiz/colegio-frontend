import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ isLoggedIn, children }) => {
    if (!isLoggedIn) {
        // Redirigir al usuario a la página de inicio de sesión si no está autenticado
        return <Navigate to="/login" replace />;
    }
    // Renderizar el componente hijo si está autenticado
    return children;
};

export default ProtectedRoute;