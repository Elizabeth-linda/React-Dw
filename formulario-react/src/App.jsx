import React, { useState, useEffect } from 'react';
import FormularioUsuario from './components/FormularioUsuario';
import ListaUsuarios from './components/ListaUsuarios';
import { obtenerUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario } from './services/api';
import './App.css';

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditando, setUsuarioEditando] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const data = await obtenerUsuarios();
      setUsuarios(data);
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
      alert('Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  const manejarSubmit = async (datosUsuario) => {
    try {
      if (usuarioEditando) {
        await actualizarUsuario(usuarioEditando.id, datosUsuario);
        setUsuarioEditando(null);
      } else {
        await crearUsuario(datosUsuario);
      }
      await cargarUsuarios();
    } catch (error) {
      console.error('Error al guardar usuario:', error);
      alert('Error al guardar usuario');
    }
  };

  const manejarEditar = (usuario) => {
    setUsuarioEditando(usuario);
  };

  const manejarEliminar = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await eliminarUsuario(id);
        await cargarUsuarios();
      } catch (error) {
        console.error('Error al eliminar usuario:', error);
        alert('Error al eliminar usuario');
      }
    }
  };

  const cancelarEdicion = () => {
    setUsuarioEditando(null);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Sistema de Gestión de Usuarios</h1>
      </header>
      
      <main className="app-main">
        <div className="formulario-section">
          <h2>{usuarioEditando ? 'Editar Usuario' : 'Agregar Nuevo Usuario'}</h2>
          <FormularioUsuario 
            onSubmit={manejarSubmit}
            usuarioInicial={usuarioEditando}
            onCancelar={cancelarEdicion}
            usuariosExistentes={usuarios}
          />
        </div>
        
        <div className="lista-section">
          <h2>Lista de Usuarios</h2>
          {loading ? (
            <div className="loading">Cargando usuarios...</div>
          ) : (
            <ListaUsuarios 
              usuarios={usuarios}
              onEditar={manejarEditar}
              onEliminar={manejarEliminar}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
