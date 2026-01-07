import { getToken } from './authService'; // <-- ¡IMPORTACIÓN CRÍTICA!

const API_BASE_URL = 'http://localhost:8080/api/notas';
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

// --- FUNCIONES AUXILIARES ---

/**
 * Obtiene la lista de Cursos (Necesario para el Select de filtro).
 */
export const getCursos = async () => {
    try {
        // ⚠️ INCLUIR JWT
        const response = await fetch(API_CURSOS, {
            headers: getAuthHeaders('application/json'),
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status} al cargar cursos.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getCursos:", error);
        throw new Error(`Error de conexión al cargar cursos: ${error.message}`);
    }
};

/**
 * Obtiene la lista de Secciones (¡NUEVO SERVICIO!)
 */
export const getSecciones = async () => {
    try {
        // ⚠️ INCLUIR JWT
        const response = await fetch(API_SECCIONES, {
            headers: getAuthHeaders('application/json'),
        });
        if (!response.ok) {
            throw new Error(`Error ${response.status} al cargar secciones.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getSecciones:", error);
        throw new Error(`Error de conexión al cargar secciones: ${error.message}`);
    }
};

/**
 * Obtiene la lista REAL de alumnos matriculados y activos en un curso.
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
        return response.json(); // Lista de AlumnoResponse
    } catch (error) {
        console.error("Error en getAlumnosPorCurso:", error);
        throw new Error(`Error de conexión: ${error.message}`);
    }
};


// --- FUNCIONES ESPECÍFICAS DE NOTAS ---

/**
 * CONSULTA CLAVE 1: Filtra y obtiene las notas registradas para un Curso, BIMESTRE y SECCIÓN específicos.
 */
export const getNotasPorCursoYBimestre = async (cursoId, bimestre, seccionId) => {
    if (!cursoId || !bimestre || !seccionId) {
        throw new Error("Debe seleccionar Curso, Sección y Bimestre para filtrar.");
    }
    
    try {
        // Usamos la ruta Path Variable que definiste: /api/notas/curso/{cursoId}/bimestre/{bimestre}/seccion/{seccionId}
        const url_path = `${API_BASE_URL}/curso/${cursoId}/bimestre/${bimestre}/seccion/${seccionId}`;
        
        // ⚠️ INCLUIR JWT
        const response = await fetch(url_path, {
            headers: getAuthHeaders('application/json'),
        }); 
        
        if (!response.ok) {
            let errorBody = await response.text();
            try { errorBody = JSON.parse(errorBody); } catch (e) {}
            
            throw new Error(errorBody.message || `Error ${response.status} al obtener notas.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getNotasPorCursoYBimestre:", error);
        throw new Error(`Error de conexión al filtrar notas: ${error.message}`);
    }
};

/**
 * CONSULTA CLAVE 2: Obtiene todas las notas de un alumno (para la Boleta de Notas).
 */
export const getNotasPorAlumno = async (alumnoId) => {
    if (!alumnoId) {
        throw new Error("Debe proporcionar un ID de alumno.");
    }
    
    try {
        const url = `${API_BASE_URL}/alumno/${alumnoId}`;
        // ⚠️ INCLUIR JWT
        const response = await fetch(url, {
            headers: getAuthHeaders('application/json'),
        }); 
        
        if (!response.ok) {
            let errorBody = await response.text();
            try { errorBody = await response.json(); } catch (e) {}
            
            throw new Error(errorBody.message || `Error ${response.status} al obtener historial de notas.`);
        }
        return response.json();
    } catch (error) {
        console.error("Error en getNotasPorAlumno:", error);
        throw new Error(`Error de conexión al obtener notas del alumno: ${error.message}`);
    }
};


/**
 * Guarda (POST) o Actualiza (PUT) un registro individual de Nota.
 */
export const saveNota = async (data, isUpdate = false) => {
    
    // ... (Tu lógica de verificación de DTO está correcta, la omitimos aquí por brevedad)
    
    const method = isUpdate ? 'PUT' : 'POST';
    const url = isUpdate ? `${API_BASE_URL}/${data.id}` : API_BASE_URL;
    
    const response = await fetch(url, {
        method: method,
        // ⚠️ INCLUIR JWT
        headers: getAuthHeaders(),
        body: JSON.stringify(data), 
    });

    if (response.status !== 201 && response.status !== 200) {
        let errorBody = {};
        try { errorBody = await response.json(); } catch (e) {
            // Si no es JSON, capturamos el error como texto
            const textError = await response.text();
            throw new Error(`Error ${response.status} al guardar la nota. Respuesta: ${textError}`);
        }
        throw new Error(errorBody.message || `Error al guardar la nota. Código: ${response.status}`);
    }
    return response.json();
};