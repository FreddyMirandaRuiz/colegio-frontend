import { getToken } from './authService'; // <-- IMPORTACIÓN NECESARIA

const API_BASE_URL = 'http://localhost:8080/api/matriculas';
const API_ALUMNOS = 'http://localhost:8080/api/alumnos';
const API_CURSOS = 'http://localhost:8080/api/cursos';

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

// --- FUNCIONES DE SOPORTE (Para llenar Selects) ---

export const getAlumnosParaMatricula = async () => {
    try {
        // ⚠️ INCLUIR JWT para el endpoint de Alumnos
        const response = await fetch(API_ALUMNOS, {
            headers: getAuthHeaders('application/json'),
        }); 
        
        if (!response.ok) {
            throw new Error(`Error ${response.status} al cargar alumnos.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getAlumnosParaMatricula:", error);
        throw new Error(`Error de conexión al cargar alumnos: ${error.message}`);
    }
};

export const getCursosParaMatricula = async () => {
    try {
        // ⚠️ INCLUIR JWT para el endpoint de Cursos
        const response = await fetch(API_CURSOS, {
            headers: getAuthHeaders('application/json'),
        }); 
        
        if (!response.ok) {
            throw new Error(`Error ${response.status} al cargar cursos.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getCursosParaMatricula:", error);
        throw new Error(`Error de conexión al cargar cursos: ${error.message}`);
    }
};


// --- FUNCIONES CRUD DE MATRÍCULAS ---

// --- GET (Listar todas) ---
export const getMatriculas = async () => {
    try {
        // ⚠️ INCLUIR JWT
        const response = await fetch(API_BASE_URL, {
            headers: getAuthHeaders('application/json'),
        });
        
        if (!response.ok) {
            throw new Error(`Error ${response.status}: ${response.statusText}`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getMatriculas:", error);
        throw new Error(`Error al cargar matrículas: ${error.message}`);
    }
};

// --- POST (Crear) ---
export const createMatricula = async (matriculaData) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(matriculaData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al registrar matrícula. Código: ${response.status}`);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updateMatricula = async (id, matriculaData) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(matriculaData),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al actualizar matrícula. Código: ${response.status}`);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deleteMatricula = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders('application/json'),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar matrícula. Código: ${response.status}`);
    }
};