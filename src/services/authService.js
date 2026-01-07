const API_URL = 'http://localhost:8080/api/auth';

/**
 * Llama al endpoint de login para obtener el JWT.
 * @param {string} username - Nombre de usuario
 * @param {string} password - Contraseña
 * @returns {Promise<object>} Objeto con el token JWT y otros detalles.
 */
export const login = async (username, password) => {
    const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        // Manejo de errores de credenciales inválidas (401)
        if (response.status === 401) {
            throw new Error("Credenciales inválidas. Por favor, verifica tu nombre de usuario y contraseña.");
        }
        throw new Error(`Error al iniciar sesión: ${response.statusText}`);
    }

    return await response.json();
};

/**
 * Guarda el JWT en el Local Storage.
 * @param {string} token - El token JWT.
 */
export const saveToken = (token) => {
    localStorage.setItem('jwtToken', token);
};

/**
 * Obtiene el token JWT del Local Storage.
 * @returns {string | null} El token o null si no existe.
 */
export const getToken = () => {
    return localStorage.getItem('jwtToken');
};

/**
 * Elimina el token del Local Storage (Logout).
 */
export const logout = () => {
    localStorage.removeItem('jwtToken');
};