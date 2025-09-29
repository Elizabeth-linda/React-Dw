import React, { useState, useEffect } from 'react';

const FormularioUsuario = ({ onSubmit, usuarioInicial, onCancelar, usuariosExistentes = [] }) => {
  const [formData, setFormData] = useState({
    dni: '',
    nombres: '',
    apellidos: '',
    fechaNacimiento: '',
    genero: '',
    ciudad: ''
  });
  
  const [errores, setErrores] = useState({});

  const ciudades = [
    'Guayaquil',
    'Quito',
    'Cuenca',
    'Ambato',
    'Manta',
    'Portoviejo',
    'Machala',
    'Loja',
    'Milagro', 
    'Duran'
    
  ];

  useEffect(() => {
    if (usuarioInicial) {
      setFormData({
        dni: usuarioInicial.dni || '',
        nombres: usuarioInicial.nombres || '',
        apellidos: usuarioInicial.apellidos || '',
        fechaNacimiento: usuarioInicial.fechaNacimiento || '',
        genero: usuarioInicial.genero || '',
        ciudad: usuarioInicial.ciudad || ''
      });
    } else {
      setFormData({
        dni: '',
        nombres: '',
        apellidos: '',
        fechaNacimiento: '',
        genero: '',
        ciudad: ''
      });
    }
    setErrores({});
  }, [usuarioInicial]);

  const validarFormulario = () => {
    const nuevosErrores = {};

    // Validar DNI (10 dígitos para Ecuador)
    if (!formData.dni) {
      nuevosErrores.dni = 'El DNI es requerido';
    } else if (!/^\d{10}$/.test(formData.dni)) {
      nuevosErrores.dni = 'El DNI debe tener exactamente 10 dígitos';
    } else {
      // Validar que el DNI no esté duplicado
      const dniExistente = usuariosExistentes.some(usuario => 
        usuario.dni === formData.dni && 
        (!usuarioInicial || usuario.dni !== usuarioInicial.dni)
      );
      
      if (dniExistente) {
        nuevosErrores.dni = 'Este DNI ya está registrado';
      }
    }

    // Validar nombres
    if (!formData.nombres.trim()) {
      nuevosErrores.nombres = 'Los nombres son requeridos';
    } else if (formData.nombres.trim().length < 2) {
      nuevosErrores.nombres = 'Los nombres deben tener al menos 2 caracteres';
    }

    // Validar apellidos
    if (!formData.apellidos.trim()) {
      nuevosErrores.apellidos = 'Los apellidos son requeridos';
    } else if (formData.apellidos.trim().length < 2) {
      nuevosErrores.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
    }

    // Validar fecha de nacimiento
    if (!formData.fechaNacimiento) {
      nuevosErrores.fechaNacimiento = 'La fecha de nacimiento es requerida';
    } else {
      const fechaNac = new Date(formData.fechaNacimiento);
      const hoy = new Date();
      const edad = hoy.getFullYear() - fechaNac.getFullYear();
      
      if (edad < 0 || edad > 120) {
        nuevosErrores.fechaNacimiento = 'Ingrese una fecha de nacimiento válida';
      }
    }

    // Validar género
    if (!formData.genero) {
      nuevosErrores.genero = 'Seleccione un género';
    }

    // Validar ciudad
    if (!formData.ciudad) {
      nuevosErrores.ciudad = 'Seleccione una ciudad';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Limpiar error específico cuando el usuario comienza a escribir
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validarFormulario()) {
      onSubmit(formData);
      if (!usuarioInicial) {
        // Solo resetear si es un nuevo usuario
        setFormData({
          dni: '',
          nombres: '',
          apellidos: '',
          fechaNacimiento: '',
          genero: '',
          ciudad: ''
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulario-usuario">
      <div className="form-group">
        <label htmlFor="dni">DNI:</label>
        <input
          type="text"
          id="dni"
          name="dni"
          value={formData.dni}
          onChange={handleChange}
          maxLength="10"
          placeholder="Ingrese 10 dígitos"
        />
        {errores.dni && <span className="error">{errores.dni}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="nombres">Nombres:</label>
        <input
          type="text"
          id="nombres"
          name="nombres"
          value={formData.nombres}
          onChange={handleChange}
          placeholder="Ingrese los nombres"
        />
        {errores.nombres && <span className="error">{errores.nombres}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="apellidos">Apellidos:</label>
        <input
          type="text"
          id="apellidos"
          name="apellidos"
          value={formData.apellidos}
          onChange={handleChange}
          placeholder="Ingrese los apellidos"
        />
        {errores.apellidos && <span className="error">{errores.apellidos}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="fechaNacimiento">Fecha de Nacimiento:</label>
        <input
          type="date"
          id="fechaNacimiento"
          name="fechaNacimiento"
          value={formData.fechaNacimiento}
          onChange={handleChange}
        />
        {errores.fechaNacimiento && <span className="error">{errores.fechaNacimiento}</span>}
      </div>

      <div className="form-group">
        <label>Género:</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="genero"
              value="masculino"
              checked={formData.genero === 'masculino'}
              onChange={handleChange}
            />
            Masculino
          </label>
          <label>
            <input
              type="radio"
              name="genero"
              value="femenino"
              checked={formData.genero === 'femenino'}
              onChange={handleChange}
            />
            Femenino
          </label>
          <label>
            <input
              type="radio"
              name="genero"
              value="otro"
              checked={formData.genero === 'otro'}
              onChange={handleChange}
            />
            Otro
          </label>
        </div>
        {errores.genero && <span className="error">{errores.genero}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="ciudad">Ciudad:</label>
        <select
          id="ciudad"
          name="ciudad"
          value={formData.ciudad}
          onChange={handleChange}
        >
          <option value="">Seleccione una ciudad</option>
          {ciudades.map(ciudad => (
            <option key={ciudad} value={ciudad}>{ciudad}</option>
          ))}
        </select>
        {errores.ciudad && <span className="error">{errores.ciudad}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {usuarioInicial ? 'Actualizar' : 'Guardar'}
        </button>
        {usuarioInicial && (
          <button type="button" onClick={onCancelar} className="btn-secondary">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default FormularioUsuario;