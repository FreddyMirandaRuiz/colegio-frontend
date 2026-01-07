import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos las funciones necesarias de tu servicio de autenticación
import { login, saveToken } from '../../../services/authService'; 
import logoColegio from '../../../assets/logo-colegio.png';
import './Login.css';

/**
 * Componente de Login conectado con Spring Boot.
 * @param {Function} onLoginSuccess - Función que actualiza el estado isLoggedIn en App.jsx
 */
const Login = ({ onLoginSuccess }) => { 
  // Usamos 'username' para coincidir con el AuthRequest de tu Backend
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Maneja los cambios en los inputs del formulario
  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  // Maneja el envío del formulario
  const handleIngresar = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Llamamos al servicio pasando los datos por separado como espera authService.js
      const data = await login(credentials.username, credentials.password);
      
      // VERIFICACIÓN CLAVE: Tu AuthResponse de Java usa 'jwtToken'
      if (data && data.jwtToken) {
        // 1. Guardamos el token en LocalStorage
        saveToken(data.jwtToken); 
        
        // 2. Guardamos la info del usuario (opcional)
        localStorage.setItem('user', JSON.stringify(data));
        
        // 3. Avisamos a App.jsx para que ponga isLoggedIn en true
        if (onLoginSuccess) {
          onLoginSuccess(data.username); 
        }
        
        // 4. Redirigimos a la raíz (Menú Principal)
        console.log("Login exitoso, redirigiendo...");
        navigate('/'); 
      } else {
        console.error("Respuesta del servidor sin jwtToken:", data);
        alert("Error de respuesta: El servidor no envió el token esperado.");
      }
    } catch (error) {
      // Captura el error 401 o errores de red
      console.error("Error en handleIngresar:", error.message);
      alert(error.message || "Credenciales inválidas. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        
        <img src={logoColegio} alt="Logo Colegio" className="login-logo" />
        <h2>Panel Académico</h2>
        
        <form onSubmit={handleIngresar}>
          <div className="form-group">
            <label htmlFor="username">Usuario</label>
            <input
              className="login-input"
              type="text"
              id="username"
              name="username" 
              placeholder="Ingresa tu usuario"
              value={credentials.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              className="login-input"
              type="password"
              id="password"
              name="password"
              placeholder="Ingresa tu contraseña"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          <button className="btn-login" type="submit" disabled={loading}>
            {loading ? 'Validando...' : 'Ingresar'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;