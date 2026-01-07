import { getToken } from './authService'; // <-- IMPORTACIÓN NECESARIA

const API_BASE_URL = 'http://localhost:8080/api/docentes';

/**
 * Función helper para generar los encabezados de autenticación.
 * @returns {object} Encabezados con JWT y Content-Type.
 */
const getAuthHeaders = (contentType = 'application/json') => {
    const token = getToken(); // Obtener el token del Local Storage
    if (!token) {
        // En un componente protegido, esto no debería ejecutarse.
        throw new Error("No autenticado. Por favor, inicia sesión.");
    }
    return {
        'Authorization': `Bearer ${token}`, // Formato JWT
        'Content-Type': contentType,
    };
};


// --- GET (Listar) ---
export const getDocentes = async () => {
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
        console.error("Error en getDocentes:", error);
        throw new Error(`Error al cargar docentes: ${error.message}`);
    }
};

// --- POST (Crear) ---
export const createDocente = async (docenteData) => {
    // ⚠️ Cambio clave: Usar getAuthHeaders()
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: getAuthHeaders(), 
        body: JSON.stringify(docenteData),
    });

    if (response.status !== 201) {
        let errorMsg = `Error al crear docente. Código: ${response.status}`;
        try {
            const errorBody = await response.json();
            errorMsg = errorBody.message || errorMsg;
        } catch (e) {
            // No hay cuerpo JSON de error, usamos el mensaje HTTP
        }
        throw new Error(errorMsg);
    }
    return response.json();
};

// --- PUT (Actualizar) ---
export const updateDocente = async (id, docenteData) => {
    // ⚠️ Cambio clave: Usar getAuthHeaders()
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(), 
        body: JSON.stringify(docenteData),
    });

    if (!response.ok) {
        let errorMsg = `Error al actualizar docente. Código: ${response.status}`;
        try {
            const errorBody = await response.json();
            errorMsg = errorBody.message || errorMsg;
        } catch (e) {
             // No hay cuerpo JSON de error
        }
        throw new Error(errorMsg);
    }
    return response.json();
};

// --- DELETE (Eliminar) ---
export const deleteDocente = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ Cambio clave: Incluir el header de autorización
        headers: getAuthHeaders('application/json'),
    });

    // 204 No Content es el esperado, 200 OK también es aceptable
    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar. Código: ${response.status}`);
    }
    // No devuelve contenido
};