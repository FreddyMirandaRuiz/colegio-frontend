import React, { useState, useEffect } from 'react';
import { createCurso, updateCurso } from "../../../services/cursosService";
import "./FormularioCurso.css";

const initialFormData = {
  nombre: '', 
  descripcion: '', 
  creditos: 0,
};

function FormularioCurso({ cursoAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const esEdicion = !!(cursoAEditar && cursoAEditar.id);

  useEffect(() => {
    if (esEdicion) {
      setFormData(cursoAEditar);
      setMensaje(null);
    } else {
      setFormData(initialFormData);
    }
  }, [cursoAEditar, esEdicion]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newValue = name === 'creditos' ? parseInt(value, 10) || 0 : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
  };
  
  const handleUpdate = async () => {
    try {
      await updateCurso(formData.id, formData); 
      setMensaje(`✅ Curso '${formData.nombre}' actualizado con éxito!`);
      setEsError(false);
      onSuccess(); 
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error al actualizar: ${err.message}`);
    }
  };

  const handleCreate = async () => {
    try {
      const nuevoCurso = await createCurso(formData);
      setMensaje(`✅ Curso '${nuevoCurso.nombre}' registrado con éxito!`);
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
    setEsError(false);

    if (!formData.nombre || !formData.descripcion || formData.creditos <= 0) {
        setEsError(true);
        setMensaje("❌ Todos los campos son obligatorios y los créditos deben ser mayores que 0.");
        return;
    }

    if (esEdicion) handleUpdate();
    else handleCreate();
  };

  return (
    <div className="curso-form-card">
      <h3 className="form-heading">
        {esEdicion ? '✏️ Editar Información del Curso' : '✍️ Registrar Nueva Asignatura'}
      </h3>
      
      {mensaje && (
        <div className={`form-feedback ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </div>
      )}

      <form className="curso-form" onSubmit={handleSubmit}>
        <div className="top-inputs">
          <div className="input-box">
            <label>Nombre del Curso</label>
            <input type="text" name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Ej. Álgebra Lineal" required />
          </div>
          <div className="input-box credits">
            <label>Créditos</label>
            <input type="number" name="creditos" value={formData.creditos} onChange={handleChange} min="1" required />
          </div>
        </div>

        <div className="input-box">
          <label>Descripción del Contenido</label>
          <textarea name="descripcion" value={formData.descripcion} onChange={handleChange} placeholder="Breve resumen del sílabo..." required rows="3"></textarea>
        </div>
        
        <div className="form-footer">
          <button type="submit" className={`btn-submit ${esEdicion ? 'btn-warn' : 'btn-primary'}`}>
            {esEdicion ? 'Actualizar Curso' : 'Crear Asignatura'}
          </button>
          
          {esEdicion && (
            <button type="button" className="btn-cancel-dark" onClick={() => onSuccess()}>
              Cancelar Edición
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioCurso;