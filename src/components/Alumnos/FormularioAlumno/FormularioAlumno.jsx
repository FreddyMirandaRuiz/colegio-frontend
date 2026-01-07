import React, { useState, useEffect } from "react";
import { createAlumno, updateAlumno } from "../../../services/alumnosService";
import "./FormularioAlumno.css"; 

const initialFormData = {
  nombres: '', apellidos: '', dni: '', fechaNacimiento: '', direccion: '', telefono: '',
};

function FormularioAlumno({ alumnoAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const esEdicion = !!(alumnoAEditar && alumnoAEditar.id);

  useEffect(() => {
    if (esEdicion) {
      setFormData(alumnoAEditar);
      setMensaje(null);
    } else {
      setFormData(initialFormData);
    }
  }, [alumnoAEditar, esEdicion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleUpdate = async () => {
    try {
      await updateAlumno(formData.id, formData);
      setMensaje(`✅ Alumno ${formData.nombres} actualizado con éxito!`);
      setEsError(false);
      onSuccess(); 
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error al actualizar: ${err.message}`);
    }
  };

  const handleCreate = async () => {
    try {
      const nuevoAlumno = await createAlumno(formData);
      setMensaje(`✅ Alumno ${nuevoAlumno.nombres} registrado con éxito!`);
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
    <div className="form-card">
      <h3 className="form-title">
        {esEdicion ? '✏️ Editar Alumno' : '✍️ Registrar Nuevo Alumno'}
      </h3>
      
      {mensaje && (
        <div className={`alert-msg ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} className="alumno-form-grid">
        <div className="inputs-container">
          <div className="input-group">
            <label>Nombres</label>
            <input type="text" name="nombres" value={formData.nombres} onChange={handleChange} placeholder="Ej. Juan" required />
          </div>
          <div className="input-group">
            <label>Apellidos</label>
            <input type="text" name="apellidos" value={formData.apellidos} onChange={handleChange} placeholder="Ej. Perez" required />
          </div>
          <div className="input-group">
            <label>DNI</label>
            <input type="text" name="dni" value={formData.dni} onChange={handleChange} placeholder="8 dígitos" required={!esEdicion} disabled={esEdicion} />
          </div>
          <div className="input-group">
            <label>Nacimiento</label>
            <input type="date" name="fechaNacimiento" value={formData.fechaNacimiento} onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Dirección</label>
            <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} placeholder="Av. Principal 123" />
          </div>
          <div className="input-group">
            <label>Teléfono</label>
            <input type="tel" name="telefono" value={formData.telefono} onChange={handleChange} placeholder="999 999 999" />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" className={`btn-submit ${esEdicion ? 'edit' : 'save'}`}>
            {esEdicion ? 'Guardar Cambios' : 'Registrar Alumno'}
          </button>
          
          {esEdicion && (
            <button type="button" className="btn-cancel" onClick={() => onSuccess()}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioAlumno;