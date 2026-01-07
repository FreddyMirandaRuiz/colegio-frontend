import { getToken } from './authService'; // <-- ¡IMPORTACIÓN CRÍTICA!

const API_BASE_URL = 'http://localhost:8080/api/periodos';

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
export const getPeriodos = async () => {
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
        console.error("Error en getPeriodos:", error);
        throw new Error(`Error al cargar períodos: ${error.message}`);
    }
};

// --- POST (Crear) ---
export const createPeriodo = async (periodoData) => {
    // Las fechas (LocalDate en Java) se envían como strings en formato ISO (YYYY-MM-DD)
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(periodoData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al registrar período. Código: ${response.status}`);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updatePeriodo = async (id, periodoData) => {
    // Las fechas (LocalDate en Java) se envían como strings en formato ISO (YYYY-MM-DD)
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(periodoData),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al actualizar período. Código: ${response.status}`);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deletePeriodo = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders('application/json'),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar período. Código: ${response.status}`);
    }
};