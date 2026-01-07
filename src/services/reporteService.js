import { getToken } from './authService'; // <-- ¡IMPORTACIÓN CRÍTICA!

const API_BASE_URL = 'http://localhost:8080/api/reportes';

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

/**
 * Llama al endpoint de promedios para un Curso y Sección específicos.
 * @param {number} cursoId - ID del curso.
 * @param {number} seccionId - ID de la sección.
 * @returns {Promise<Array>} Lista de PromedioCursoResponse.
 */
export const getReportePromedios = async (cursoId, seccionId) => {
    const url = `${API_BASE_URL}/promedios?cursoId=${cursoId}&seccionId=${seccionId}`;
    
    // ⚠️ INCLUIR JWT
    const response = await fetch(url, {
        headers: getAuthHeaders('application/json'),
    });
    
    // Si la respuesta no es 2xx, lanza un error con el código de estado
    if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudo cargar el reporte de promedios.`);
    }
    return response.json();
};

/**
 * Llama al endpoint de desaprobados para un Curso y Sección específicos.
 * @param {number} cursoId - ID del curso.
 * @param {number} seccionId - ID de la sección.
 * @returns {Promise<Array>} Lista de PromedioCursoResponse (solo desaprobados).
 */
export const getReporteDesaprobados = async (cursoId, seccionId) => {
    const url = `${API_BASE_URL}/desaprobados?cursoId=${cursoId}&seccionId=${seccionId}`;
    
    // ⚠️ INCLUIR JWT
    const response = await fetch(url, {
        headers: getAuthHeaders('application/json'),
    });
    
    if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudo cargar el reporte de desaprobados.`);
    }
    return response.json();
};