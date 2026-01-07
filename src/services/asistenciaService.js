import { getToken } from './authService'; // <-- IMPORTACIÓN NECESARIA

const API_BASE_URL = 'http://localhost:8080/api/asistencias';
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

// --- FUNCIONES AUXILIARES (Para Selects en el Formulario) ---

/**
 * Obtiene la lista de Cursos.
 */
export const getCursosParaAsistencia = async () => {
    try {
        // ⚠️ INCLUIR JWT
        const response = await fetch(API_CURSOS, {
            headers: getAuthHeaders(),
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status} al cargar cursos.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getCursosParaAsistencia:", error);
        throw new Error(`Error de conexión al cargar cursos: ${error.message}`);
    }
};


/**
 * Obtiene la lista REAL de alumnos matriculados y activos en un curso.
 * (Ruta: /api/cursos/{id}/alumnos)
 */
export const getAlumnosPorCurso = async (cursoId) => {
    if (!cursoId) {
        throw new Error("Debe proporcionar un ID de curso.");
    }
    try {
        const url = `${API_CURSOS}/${cursoId}/alumnos`;
        // ⚠️ INCLUIR JWT
        const response = await fetch(url, {
            headers: getAuthHeaders('application/json'),
        });
        
        if (!response.ok) {
            throw new Error(`Error ${response.status} al obtener alumnos del curso.`);
        }
        return response.json(); 
    } catch (error) {
        console.error("Error en getAlumnosPorCurso:", error);
        throw new Error(`Error de conexión: ${error.message}`);
    }
};


// --- FUNCIONES CRUD Y FILTRADO DE ASISTENCIA ---

/**
 * CONSULTA CLAVE: Filtra y obtiene la asistencia registrada para un Curso y una Fecha específicos.
 * (Ruta: /api/asistencias/curso/{cursoId}/fecha/{fecha})
 */
export const getAsistenciaPorCursoYFecha = async (cursoId, fecha) => {
    // La fecha debe estar en formato YYYY-MM-DD
    if (!cursoId || !fecha) {
        throw new Error("Debe seleccionar un Curso y una Fecha para filtrar.");
    }
    
    try {
        const url = `${API_BASE_URL}/curso/${cursoId}/fecha/${fecha}`;
        // ⚠️ INCLUIR JWT
        const response = await fetch(url, {
            headers: getAuthHeaders('application/json'),
        });
        
        if (!response.ok) {
            let errorBody = await response.text();
            try { errorBody = JSON.parse(errorBody); } catch (e) {}
            
            throw new Error(errorBody.message || `Error ${response.status} al obtener asistencia.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getAsistenciaPorCursoYFecha:", error);
        throw new Error(`Error de conexión al filtrar asistencia: ${error.message}`);
    }
};


/**
 * Guarda (POST) o Actualiza (PUT) un registro individual de Asistencia.
 */
export const saveAsistencia = async (data, isUpdate = false) => {
    const method = isUpdate ? 'PUT' : 'POST';
    const url = isUpdate ? `${API_BASE_URL}/${data.id}` : API_BASE_URL;

    // data debe ser un objeto AsistenciaRequest: { alumnoId, cursoId, fecha, estado, [id] }
    
    const response = await fetch(url, {
        method: method,
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(data),
    });

    if (response.status !== 201 && response.status !== 200) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {}
        throw new Error(errorBody.message || `Error al guardar asistencia. Código: ${response.status}`);
    }
    return response.json();
};

/**
 * Elimina un registro individual de Asistencia.
 */
export const deleteAsistencia = async (id) => {
    const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders('application/json'),
    });

    if (response.status !== 204 && response.status !== 200) {
        throw new Error(`Error al eliminar asistencia. Código: ${response.status}`);
    }
};