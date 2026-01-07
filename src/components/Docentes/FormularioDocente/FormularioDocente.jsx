import React, { useState, useEffect } from "react";
import { createDocente, updateDocente } from "../../../services/docentesService";
import "./FormularioDocente.css"; // Importación del CSS separado

const initialFormData = {
  nombres: '', apellidos: '', dni: '', correo: '', telefono: '', especialidad: '',
};

function FormularioDocente({ docenteAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const esEdicion = !!(docenteAEditar && docenteAEditar.id);

  useEffect(() => {
    if (esEdicion) {
      setFormData(docenteAEditar);
      setMensaje(null);
    } else {
      setFormData(initialFormData);
    }
  }, [docenteAEditar, esEdicion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleUpdate = async () => {
    try {
      await updateDocente(formData.id, formData); 
      setMensaje(`✅ Docente ${formData.nombres} actualizado con éxito!`);
      setEsError(false);
      onSuccess(); 
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error al actualizar: ${err.message}`);
    }
  };

  const handleCreate = async () => {
    try {
      const nuevoDocente = await createDocente(formData);
      setMensaje(`✅ Docente ${nuevoDocente.nombres} registrado con éxito!`);
      setEsError(false);
      setFormData(initialFormData); 
      onSuccess();
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error al registrar: ${err.message}`);
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setMensaje(null);
    if (esEdicion) handleUpdate();
    else handleCreate();
  };

  return (
    <div className="docente-form-container">
      <h3 className="form-title">
        {esEdicion ? '✏️ Editar Docente' : '✍️ Registrar Nuevo Docente'}
      </h3>
      
      {mensaje && (
        <p className={`status-message ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </p>
      )}

      <form className="docente-form" onSubmit={handleSubmit}>
        <div className="form-inputs-grid">
          <input type="text" name="nombres" value={formData.nombres} onChange={handleChange} placeholder="Nombres" required />
          <input type="text" name="apellidos" value={formData.apellidos} onChange={handleChange} placeholder="Apellidos" required />
          <input 
            type="text" 
            name="dni" 
            value={formData.dni} 
            onChange={handleChange} 
            placeholder="DNI (8 dígitos)" 
            required={!esEdicion} 
            disabled={esEdicion} 
            title={esEdicion ? "El DNI no se puede editar" : ""} 
            maxLength="8" 
          />
          <input type="email" name="correo" value={formData.correo} onChange={handleChange} placeholder="Correo Electrónico" required />
          <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="Teléfono" required />
          <input type="text" name="especialidad" value={formData.especialidad} onChange={handleChange} placeholder="Especialidad" required />
        </div>
        
        <div className="form-actions-row">
          <button type="submit" className={`btn-docente ${esEdicion ? 'btn-edit-warning' : 'btn-info-action'}`}>
            {esEdicion ? 'Guardar Cambios' : 'Registrar Docente'}
          </button>
          
          {esEdicion && (
            <button type="button" className="btn-docente btn-secondary-action" onClick={() => onSuccess()}>
              Cancelar Edición
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioDocente;