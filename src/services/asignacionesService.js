import { getToken } from './authService'; // <-- ¡IMPORTACIÓN CRÍTICA!

const API_BASE_URL = 'http://localhost:8080/api/asignaciones';

// Asumimos que también necesitarás servicios para las entidades relacionadas (Docente, Curso, Sección)
const API_DOCENTES = 'http://localhost:8080/api/docentes';
const API_CURSOS = 'http://localhost:8080/api/cursos';
const API_SECCIONES = 'http://localhost:8080/api/secciones';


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


// --- Funciones Auxiliares para Fetch de Entidades relacionadas ---

export const getDocentes = async () => {
    // ⚠️ INCLUIR JWT
    const response = await fetch(API_DOCENTES, {
        headers: getAuthHeaders('application/json'),
    });
    if (!response.ok) throw new Error('Error al cargar docentes.');
    return response.json();
};

export const getCursos = async () => {
    // ⚠️ INCLUIR JWT
    const response = await fetch(API_CURSOS, {
        headers: getAuthHeaders('application/json'),
    });
    if (!response.ok) throw new Error('Error al cargar cursos.');
    return response.json();
};

export const getSecciones = async () => {
    // ⚠️ INCLUIR JWT
    const response = await fetch(API_SECCIONES, {
        headers: getAuthHeaders('application/json'),
    });
    if (!response.ok) throw new Error('Error al cargar secciones.');
    return response.json();
};


// --- Funciones CRUD de ASIGNACIÓN ---

// 1. Listar todas las asignaciones
export const getAsignaciones = async () => {
    // ⚠️ INCLUIR JWT
    const response = await fetch(API_BASE_URL, {
        headers: getAuthHeaders('application/json'),
    });
    if (!response.ok) throw new Error('Error al listar asignaciones.');
    return response.json();
};

// 2. Registrar nueva asignación (POST)
export const createAsignacion = async (asignacionData) => {
    const response = await fetch(API_BASE_URL, {
        method: 'POST',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(asignacionData),
    });

    if (response.status !== 201) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al crear asignación. Código: ${response.status}`);
    }
    return response.json();
};

// 3. Cambiar estado (Activar/Desactivar) (PATCH)
export const toggleAsignacionEstado = async (id, activo) => {
    // El método PATCH necesita los headers de autorización, aunque no envíe JSON en el cuerpo.
    const response = await fetch(`${API_BASE_URL}/${id}/estado?activo=${activo}`, {
        method: 'PATCH',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
    });

    if (!response.ok) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al cambiar estado. Código: ${response.status}`);
    }
    return response.json();
};

// 4. Eliminar asignación (DELETE)
export const deleteAsignacion = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar. Código: ${response.status}`);
    }
    // No devuelve contenido (204 No Content)
};