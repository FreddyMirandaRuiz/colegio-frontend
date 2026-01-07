import { getToken } from './authService'; // <-- IMPORTACIÓN NECESARIA

const API_BASE_URL = 'http://localhost:8080/api/horarios';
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

// --- FUNCIONES DE SOPORTE (Para llenar el Select de Cursos) ---

export const getCursosParaHorario = async () => {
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
        console.error("Error en getCursosParaHorario:", error);
        throw new Error(`Error de conexión al cargar cursos: ${error.message}`);
    }
};


// --- FUNCIONES CRUD DE HORARIOS ---

// --- GET (Listar todos) ---
export const getHorarios = async () => {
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
        console.error("Error en getHorarios:", error);
        throw new Error(`Error al cargar horarios: ${error.message}`);
    }
};

// --- POST (Crear) ---
export const createHorario = async (horarioData) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(horarioData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al registrar horario. Código: ${response.status}`);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updateHorario = async (id, horarioData) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(horarioData),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al actualizar horario. Código: ${response.status}`);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deleteHorario = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders('application/json'),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar horario. Código: ${response.status}`);
    }
};