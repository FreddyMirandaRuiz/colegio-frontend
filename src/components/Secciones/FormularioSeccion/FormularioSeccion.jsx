import React, { useState, useEffect } from 'react';
import { createSeccion, updateSeccion } from '../../../services/seccionesService';
import './FormularioSeccion.css';

const initialFormData = {
  nombre: '',
  grado: 1,
  activo: true,
};

function FormularioSeccion({ seccionAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const esEdicion = !!(seccionAEditar && seccionAEditar.id);

  useEffect(() => {
    if (esEdicion) {
      setFormData({
        id: seccionAEditar.id,
        nombre: seccionAEditar.nombre,
        grado: seccionAEditar.grado,
        activo: seccionAEditar.activo,
      });
      setMensaje(null);
    } else {
      setFormData(initialFormData);
    }
  }, [seccionAEditar, esEdicion]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = type === 'checkbox' ? checked : value;

    if (name === 'grado') {
      newValue = parseInt(value) || 0;
    }
    
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setEsError(false);
    
    if (!formData.nombre.trim() || formData.grado < 1) {
      setEsError(true);
      setMensaje("❌ El nombre es obligatorio y el grado debe ser mayor a 0.");
      return;
    }

    try {
      if (esEdicion) {
        await updateSeccion(formData.id, formData);
        setMensaje(`✅ Sección "${formData.nombre}" actualizada.`);
      } else {
        await createSeccion(formData);
        setMensaje(`✅ Sección "${formData.nombre}" creada con éxito.`);
        setFormData(initialFormData);
      }
      onSuccess();
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="seccion-form-card">
      <h3 className="form-emerald-title">
        {esEdicion ? '✏️ Editar Configuración de Sección' : '✍️ Registrar Nueva Sección'}
      </h3>
      
      {mensaje && (
        <div className={`status-msg ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </div>
      )}

      <form className="seccion-form-layout" onSubmit={handleSubmit}>
        <div className="input-group-main">
          <div className="field">
            <label>Nombre de Sección</label>
            <input 
              type="text" 
              name="nombre" 
              placeholder="Ej: Primero A"
              value={formData.nombre} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="field">
            <label>Nivel / Grado</label>
            <input 
              type="number" 
              name="grado" 
              value={formData.grado} 
              onChange={handleChange} 
              min="1"
              required 
            />
          </div>

          <div className="field checkbox-field">
            <label className="switch-container">
              <input 
                type="checkbox" 
                name="activo" 
                checked={formData.activo} 
                onChange={handleChange} 
              />
              <span className="slider"></span>
              <span className="label-text">{formData.activo ? 'Estado: Activo' : 'Estado: Inactivo'}</span>
            </label>
          </div>
        </div>
        
        <div className="form-buttons">
          <button type="submit" className={`btn-submit ${esEdicion ? 'btn-edit' : 'btn-save'}`}>
            {esEdicion ? 'Guardar Cambios' : 'Crear Sección'}
          </button>
          {esEdicion && (
            <button type="button" className="btn-cancel" onClick={onSuccess}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioSeccion;