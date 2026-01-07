import { getToken } from './authService'; // <-- Importación necesaria para JWT

const API_BASE_URL = 'http://localhost:8080/api/alumnos';

/**
 * Función helper para generar los encabezados de autenticación.
 * @returns {object} Encabezados con JWT y Content-Type.
 */
const getAuthHeaders = () => {
    const token = getToken(); // Obtener el token del Local Storage
    if (!token) {
        // En este punto, el ProtectedRoute del App.jsx debería haber
        // evitado que llegues aquí, pero es una buena práctica.
        throw new Error("No autenticado. Por favor, inicia sesión.");
    }
    return {
        'Authorization': `Bearer ${token}`, // Formato JWT
        'Content-Type': 'application/json',
    };
};

// --- GET (Listar) ---
export const getAlumnos = async () => {
    // ⚠️ Cambio clave: Incluir el header de autorización
    const response = await fetch(API_BASE_URL, {
        headers: getAuthHeaders(),
    }); 
    if (!response.ok) {
        throw new Error(`Error al cargar alumnos: ${response.statusText}`);
    }
    return response.json();
};

// --- POST (Crear) ---
export const createAlumno = async (alumnoData) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ Cambio clave: Usar getAuthHeaders()
        headers: getAuthHeaders(), 
        body: JSON.stringify(alumnoData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al crear alumno. Código: ${response.status}`);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updateAlumno = async (id, alumnoData) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        // ⚠️ Cambio clave: Usar getAuthHeaders()
        headers: getAuthHeaders(), 
        body: JSON.stringify(alumnoData),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al actualizar alumno. Código: ${response.status}`);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deleteAlumno = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ Cambio clave: Incluir el header de autorización
        headers: getAuthHeaders(),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar. Código: ${response.status}`);
    }
};