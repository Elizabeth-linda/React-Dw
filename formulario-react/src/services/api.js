import axios from 'axios';

const API_URL = 'http://localhost:3001';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 5000
});

// Interceptor para manejo de errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error en la API:', error);
    if (error.code === 'ECONNABORTED') {
      throw new Error('Tiempo de espera agotado. Verifique su conexión.');
    }
    if (error.response) {
      // Error del servidor
      throw new Error(`Error del servidor: ${error.response.status}`);
    } else if (error.request) {
      // Error de red
      throw new Error('Error de conexión. Verifique que json-server esté ejecutándose.');
    }
    throw error;
  }
);

// Funciones para el CRUD de usuarios
export const obtenerUsuarios = async () => {
  try {
    const response = await api.get('/usuarios');
    return response.data;
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    throw error;
  }
};

export const obtenerUsuarioPorId = async (id) => {
  try {
    const response = await api.get(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener usuario por ID:', error);
    throw error;
  }
};

export const crearUsuario = async (usuario) => {
  try {
    const response = await api.post('/usuarios', {
      ...usuario,
      fechaCreacion: new Date().toISOString(),
      fechaActualizacion: new Date().toISOString()
    });
    return response.data;
  } catch (error) {
    console.error('Error al crear usuario:', error);
    throw error;
  }
};

export const actualizarUsuario = async (id, usuario) => {
  try {
    const response = await api.put(`/usuarios/${id}`, {
      ...usuario,
      id,
      fechaActualizacion: new Date().toISOString()
    });
    return response.data;
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    throw error;
  }
};

export const eliminarUsuario = async (id) => {
  try {
    const response = await api.delete(`/usuarios/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    throw error;
  }
};

// Función para verificar la conexión con la API
export const verificarConexion = async () => {
  try {
    await api.get('/usuarios');
    return true;
  } catch (error) {
    return false;
  }
};