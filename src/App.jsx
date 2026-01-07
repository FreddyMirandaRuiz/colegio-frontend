import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { getToken, logout } from './services/authService';

// --- Importación de Páginas ---
import MenuPrincipal from './pages/MenuPrincipal/MenuPrincipal'; // <-- IMPORTADO
import AlumnosPage from './pages/Alumnos/AlumnosPage'; 
import DocentesPage from './pages/Docentes/DocentesPage'; 
import CursosPage from './pages/Cursos/CursosPage'; 
import MatriculasPage from './pages/Matriculas/MatriculasPage'; 
import HorariosPage from './pages/Horarios/HorariosPage'; 
import SeccionesPage from './pages/Secciones/SeccionesPage';
import PeriodosPage from './pages/Periodos/PeriodosPage';
import AsistenciaPage from './pages/Asistencia/AsistenciaPage';
import NotasPage from './pages/Notas/NotasPage';
import BoletaPage from './pages/Boleta/BoletaPage';
import AsignacionesPage from './pages/Asignaciones/AsignacionesPage';
import ReportesPage from './pages/Reportes/ReportesPage';

// --- Seguridad ---
import Login from './components/auth/Login/Login';
import ProtectedRoute from './components/ProtectedRoute';

// --- Estilos Globales ---
import './App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [username, setUsername] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    // Verificar sesión al cargar
    useEffect(() => {
        const token = getToken();
        if (token) {
            setIsLoggedIn(true);
            setUsername('Docente'); // En producción, decodificar el nombre del JWT
        }
    }, []);

    const handleLoginSuccess = (user) => {
        setIsLoggedIn(true);
        setUsername(user);
        navigate('/'); // Al loguearse, va directo al Menú Principal
    };

    const handleLogout = () => {
        logout();
        setIsLoggedIn(false);
        setUsername('');
        navigate('/login');
    };

    return (
        <div className="app-main-container">
            {/* Solo mostramos contenido si estamos en login o si el usuario está autenticado */}
            <main className="app-content">
                <Routes>
                    {/* RUTA PÚBLICA */}
                    <Route path="/login" element={<Login onLoginSuccess={handleLoginSuccess} />} />

                    {/* RUTA RAÍZ: Ahora carga el MenuPrincipal */}
                    <Route path="/" element={
                        <ProtectedRoute isLoggedIn={isLoggedIn}>
                            <MenuPrincipal />
                        </ProtectedRoute>
                    } />

                    {/* RUTAS DE MÓDULOS (PROTEGIDAS) */}
                    <Route path="/alumnos" element={<ProtectedRoute isLoggedIn={isLoggedIn}><AlumnosPage /></ProtectedRoute>} />
                    <Route path="/docentes" element={<ProtectedRoute isLoggedIn={isLoggedIn}><DocentesPage /></ProtectedRoute>} />
                    <Route path="/cursos" element={<ProtectedRoute isLoggedIn={isLoggedIn}><CursosPage /></ProtectedRoute>} />
                    <Route path="/matriculas" element={<ProtectedRoute isLoggedIn={isLoggedIn}><MatriculasPage /></ProtectedRoute>} />
                    <Route path="/horarios" element={<ProtectedRoute isLoggedIn={isLoggedIn}><HorariosPage /></ProtectedRoute>} />
                    <Route path="/secciones" element={<ProtectedRoute isLoggedIn={isLoggedIn}><SeccionesPage /></ProtectedRoute>} />
                    <Route path="/periodos" element={<ProtectedRoute isLoggedIn={isLoggedIn}><PeriodosPage /></ProtectedRoute>} />
                    <Route path="/asistencia" element={<ProtectedRoute isLoggedIn={isLoggedIn}><AsistenciaPage /></ProtectedRoute>} />
                    <Route path="/notas" element={<ProtectedRoute isLoggedIn={isLoggedIn}><NotasPage /></ProtectedRoute>} />
                    <Route path="/boleta" element={<ProtectedRoute isLoggedIn={isLoggedIn}><BoletaPage /></ProtectedRoute>} />
                    <Route path="/asignaciones" element={<ProtectedRoute isLoggedIn={isLoggedIn}><AsignacionesPage /></ProtectedRoute>} />
                    <Route path="/reportes" element={<ProtectedRoute isLoggedIn={isLoggedIn}><ReportesPage /></ProtectedRoute>} />
                </Routes>
            </main>
        </div>
    );
}

export default App;