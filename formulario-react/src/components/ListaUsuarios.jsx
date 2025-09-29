import React from 'react';

const ListaUsuarios = ({ usuarios, onEditar, onEliminar }) => {
  if (usuarios.length === 0) {
    return (
      <div className="no-usuarios">
        <p>No hay usuarios registrados</p>
      </div>
    );
  }

  const calcularEdad = (fechaNacimiento) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesActual = hoy.getMonth();
    const diaActual = hoy.getDate();
    const mesNacimiento = nacimiento.getMonth();
    const diaNacimiento = nacimiento.getDate();

    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
      edad--;
    }
    return edad;
  };

  const formatearFecha = (fecha) => {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-ES', opciones);
  };

  return (
    <div className="lista-usuarios">
      <div className="usuarios-grid">
        {usuarios.map(usuario => (
          <div key={usuario.id} className="usuario-card">
            <div className="usuario-info">
              <h3>{usuario.nombres} {usuario.apellidos}</h3>
              <div className="usuario-detalles">
                <p><strong>DNI:</strong> {usuario.dni}</p>
                <p><strong>Fecha de Nacimiento:</strong> {formatearFecha(usuario.fechaNacimiento)}</p>
                <p><strong>Edad:</strong> {calcularEdad(usuario.fechaNacimiento)} años</p>
                <p><strong>Género:</strong> {usuario.genero}</p>
                <p><strong>Ciudad:</strong> {usuario.ciudad}</p>
              </div>
            </div>
            
            <div className="usuario-acciones">
              <button 
                onClick={() => onEditar(usuario)}
                className="btn-editar"
              >
                ✏️ Editar
              </button>
              <button 
                onClick={() => onEliminar(usuario.id)}
                className="btn-eliminar"
              >
                🗑️ Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="usuarios-estadisticas">
        <p><strong>Total de usuarios:</strong> {usuarios.length}</p>
      </div>
    </div>
  );
};

export default ListaUsuarios;
