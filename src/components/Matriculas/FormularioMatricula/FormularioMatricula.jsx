import React, { useState, useEffect } from "react";
import { 
    createMatricula, 
    updateMatricula,
    getAlumnosParaMatricula, 
    getCursosParaMatricula 
} from "../../../services/matriculasService";
import "./FormularioMatricula.css";

const initialFormData = {
  alumnoId: '',
  cursoId: '',
  estado: 'ACTIVO',
};

const ESTADOS_DISPONIBLES = ['ACTIVO', 'RETIRADO', 'FINALIZADO'];

function FormularioMatricula({ matriculaAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [alumnos, setAlumnos] = useState([]);
  const [cursos, setCursos] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const [cargandoRelaciones, setCargandoRelaciones] = useState(true);
  
  const esEdicion = !!(matriculaAEditar && matriculaAEditar.id);

  // 1. Cargar Alumnos y Cursos para los Selects
  useEffect(() => {
    const loadRelations = async () => {
      try {
        const [alData, cuData] = await Promise.all([
          getAlumnosParaMatricula(),
          getCursosParaMatricula()
        ]);
        setAlumnos(alData);
        setCursos(cuData);
        
        if (!esEdicion && alData.length > 0 && cuData.length > 0) {
          setFormData(prev => ({
            ...prev,
            alumnoId: alData[0].id,
            cursoId: cuData[0].id
          }));
        }
      } catch (err) {
        setEsError(true);
        setMensaje("❌ Error al conectar con el servidor para obtener listas.");
      } finally {
        setCargandoRelaciones(false);
      }
    };
    loadRelations();
  }, [esEdicion]);

  // 2. Sincronizar con el modo edición
  useEffect(() => {
    if (esEdicion) {
      setFormData({
        id: matriculaAEditar.id,
        alumnoId: matriculaAEditar.alumnoId,
        cursoId: matriculaAEditar.cursoId,
        estado: matriculaAEditar.estado,
      });
    } else if (!cargandoRelaciones) {
      setFormData({
        alumnoId: alumnos[0]?.id || '',
        cursoId: cursos[0]?.id || '',
        estado: 'ACTIVO',
      });
    }
  }, [matriculaAEditar, esEdicion, alumnos, cursos, cargandoRelaciones]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name.includes('Id') ? parseInt(value) : value 
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setEsError(false);

    try {
      if (esEdicion) {
        await updateMatricula(formData.id, formData);
        setMensaje(`✅ Matrícula #${formData.id} actualizada.`);
      } else {
        const nueva = await createMatricula(formData);
        setMensaje(`✅ Matrícula #${nueva.id} creada con éxito.`);
      }
      onSuccess();
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error: ${err.message}`);
    }
  };

  if (cargandoRelaciones) return <div className="form-loader-gold">Preparando registros...</div>;

  return (
    <div className="matricula-form-card">
      <h3 className="form-gold-title">
        {esEdicion ? '📋 Modificar Registro de Inscripción' : '➕ Nueva Inscripción Académica'}
      </h3>
      
      {mensaje && (
        <div className={`form-alert ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </div>
      )}

      <form className="matricula-form-grid" onSubmit={handleSubmit}>
        <div className="select-group">
          <label>Alumno</label>
          <select name="alumnoId" value={formData.alumnoId} onChange={handleChange} required>
            {alumnos.map(al => (
              <option key={al.id} value={al.id}>{al.nombres} {al.apellidos}</option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label>Curso / Asignatura</label>
          <select name="cursoId" value={formData.cursoId} onChange={handleChange} required>
            {cursos.map(cu => (
              <option key={cu.id} value={cu.id}>{cu.nombre}</option>
            ))}
          </select>
        </div>

        <div className="select-group">
          <label>Estado Académico</label>
          <select name="estado" value={formData.estado} onChange={handleChange} required>
            {ESTADOS_DISPONIBLES.map(est => (
              <option key={est} value={est}>{est}</option>
            ))}
          </select>
        </div>
        
        <div className="form-actions-full">
          <button type="submit" className={`btn-gold-main ${esEdicion ? 'btn-edit' : 'btn-new'}`}>
            {esEdicion ? 'Actualizar Matrícula' : 'Confirmar Inscripción'}
          </button>
          {esEdicion && (
            <button type="button" className="btn-gold-cancel" onClick={onSuccess}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioMatricula;