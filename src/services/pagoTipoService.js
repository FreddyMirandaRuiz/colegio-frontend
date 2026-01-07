import { getToken } from './authService'; // <-- IMPORTAR EL HELPER DEL TOKEN

const API_URL = 'http://localhost:8080/api/pagos/tipos';

/**
 * Función helper para generar los encabezados de autenticación.
 * @returns {object} Encabezados con JWT.
 */
const getAuthHeaders = () => {
    const token = getToken(); // Obtener el token del Local Storage
    if (!token) {
        // En un caso real, si no hay token, deberías redirigir al login o lanzar un error.
        // Aquí lanzamos un error para manejo en el componente.
        throw new Error("No autenticado. Por favor, inicia sesión.");
    }
    return {
        'Authorization': `Bearer ${token}`, // Formato estándar JWT
        'Content-Type': 'application/json',
    };
};


// Obtener todos los tipos de pago (petición GET)
export const getPagoTipos = async () => {
    const response = await fetch(API_URL, {
        headers: getAuthHeaders(), // <-- INCLUYE EL JWT
    });
    if (!response.ok) {
        throw new Error(`Error al listar Tipos de Pago: ${response.status}`);
    }
    return await response.json();
};

// Obtener un tipo de pago por ID (petición GET)
export const getPagoTipoById = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        headers: getAuthHeaders(), // <-- INCLUYE EL JWT
    });
    if (!response.ok) {
        throw new Error(`Error al buscar Tipo de Pago ID ${id}: ${response.status}`);
    }
    return await response.json();
};

// Crear un nuevo tipo de pago (petición POST)
export const createPagoTipo = async (pagoTipoData) => {
    // Usamos 'getAuthHeaders()' que ya incluye 'Content-Type: application/json'
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: getAuthHeaders(), // <-- INCLUYE EL JWT
        body: JSON.stringify(pagoTipoData),
    });
    if (!response.ok) {
        // En un entorno real, manejaríamos errores de validación (400) o de negocio.
        throw new Error(`Error al crear Tipo de Pago: ${response.status}`);
    }
    return await response.json();
};

// Actualizar un tipo de pago existente (petición PUT)
export const updatePagoTipo = async (id, pagoTipoData) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(), // <-- INCLUYE EL JWT
        body: JSON.stringify(pagoTipoData),
    });
    if (!response.ok) {
        throw new Error(`Error al actualizar Tipo de Pago ID ${id}: ${response.status}`);
    }
    return await response.json();
};

// Eliminar un tipo de pago (petición DELETE)
export const deletePagoTipo = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(), // <-- INCLUYE EL JWT
    });
    if (!response.ok) {
        throw new Error(`Error al eliminar Tipo de Pago ID ${id}: ${response.status}`);
    }
    // No devuelve contenido (204 No Content), por lo que no parseamos JSON
};