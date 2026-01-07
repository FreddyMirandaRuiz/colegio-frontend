import { getToken } from './authService'; // <-- IMPORTACIÓN NECESARIA

const API_BASE_URL = 'http://localhost:8080/api/cursos';

/**
 * Función helper para generar los encabezados de autenticación.
 * @returns {object} Encabezados con JWT y Content-Type.
 */
const getAuthHeaders = (contentType = 'application/json') => {
    const token = getToken(); // Obtener el token del Local Storage
    if (!token) {
        throw new Error("No autenticado. Por favor, inicia sesión.");
    }
    return {
        'Authorization': `Bearer ${token}`, // Formato JWT
        'Content-Type': contentType,
    };
};

// --- GET (Listar todos) ---
export const getCursos = async () => {
    try {
        // ⚠️ Cambio clave: Incluir el header de autorización
        const response = await fetch(API_BASE_URL, {
            headers: getAuthHeaders('application/json'),
        }); 
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getCursos:", error);
        // Si el error es por falta de token (que debería ser manejado por ProtectedRoute)
        // lanzamos el error de conexión si es necesario.
        throw new Error(`Error al cargar cursos: ${error.message}`);
    }
};

// --- POST (Crear) ---
export const createCurso = async (cursoData) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ Cambio clave: Usar getAuthHeaders()
        headers: getAuthHeaders(), 
        body: JSON.stringify(cursoData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al registrar curso. Código: ${response.status}`);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updateCurso = async (id, cursoData) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        // ⚠️ Cambio clave: Usar getAuthHeaders()
        headers: getAuthHeaders(), 
        body: JSON.stringify(cursoData),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al actualizar curso. Código: ${response.status}`);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deleteCurso = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ Cambio clave: Incluir el header de autorización
        headers: getAuthHeaders('application/json'),
    });

    // 204 No Content es el esperado
    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar curso. Código: ${response.status}`);
    }
};