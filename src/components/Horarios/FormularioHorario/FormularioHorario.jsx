import React, { useState, useEffect } from "react";
import { 
    createHorario, 
    updateHorario,
    getCursosParaHorario 
} from "../../../services/horariosService";
import "./FormularioHorario.css";

const initialFormData = {
  dia: 'LUNES', 
  horaInicio: '08:00', 
  horaFin: '09:30',
  cursoId: '', 
};

const DIAS_SEMANA = ['LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'];

function FormularioHorario({ horarioAEditar, onSuccess }) {
  const [formData, setFormData] = useState(initialFormData);
  const [cursos, setCursos] = useState([]);
  const [mensaje, setMensaje] = useState(null);
  const [esError, setEsError] = useState(false);
  const [cargandoRelaciones, setCargandoRelaciones] = useState(true);

  const esEdicion = !!(horarioAEditar && horarioAEditar.id);

  // 1. Cargar Cursos para el Select
  useEffect(() => {
    const loadCursos = async () => {
      try {
        const cursosData = await getCursosParaHorario();
        setCursos(cursosData);
        
        if (!esEdicion && cursosData.length > 0) {
          setFormData(prev => ({ ...prev, cursoId: cursosData[0].id }));
        }
      } catch (err) {
        setEsError(true);
        setMensaje("❌ Error al cargar lista de cursos.");
      } finally {
        setCargandoRelaciones(false);
      }
    };
    loadCursos();
  }, [esEdicion]);

  // 2. Modo Edición
  useEffect(() => {
    if (esEdicion) {
      setFormData({
        id: horarioAEditar.id,
        dia: horarioAEditar.dia,
        horaInicio: horarioAEditar.horaInicio,
        horaFin: horarioAEditar.horaFin,
        cursoId: horarioAEditar.cursoId,
      });
      setMensaje(null);
    } else if (!cargandoRelaciones) {
      setFormData(prev => ({
        ...initialFormData,
        cursoId: cursos[0]?.id || ''
      }));
    }
  }, [horarioAEditar, esEdicion, cursos, cargandoRelaciones]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'cursoId' ? parseInt(value) : value 
    }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje(null);
    setEsError(false);

    if (formData.horaInicio >= formData.horaFin) {
      setEsError(true);
      setMensaje("❌ La hora de inicio debe ser menor a la hora de fin.");
      return;
    }

    try {
      if (esEdicion) {
        await updateHorario(formData.id, formData);
        setMensaje(`✅ Horario #${formData.id} actualizado.`);
      } else {
        const nuevo = await createHorario(formData);
        setMensaje(`✅ Horario #${nuevo.id} registrado.`);
      }
      onSuccess();
    } catch (err) {
      setEsError(true);
      setMensaje(`❌ Error: ${err.message}`);
    }
  };

  if (cargandoRelaciones && !esEdicion) return <div className="loader-blue">Cargando cursos...</div>;

  return (
    <div className="horario-form-card">
      <h3 className="form-blue-title">
        {esEdicion ? '✏️ Modificar Bloque Horario' : '✍️ Programar Nuevo Horario'}
      </h3>
      
      {mensaje && (
        <div className={`form-status ${esError ? 'error' : 'success'}`}>
          {mensaje}
        </div>
      )}

      <form className="horario-grid" onSubmit={handleSubmit}>
        <div className="field-box">
          <label>Día de Clase</label>
          <select name="dia" value={formData.dia} onChange={handleChange} required>
            {DIAS_SEMANA.map(dia => (
              <option key={dia} value={dia}>{dia}</option>
            ))}
          </select>
        </div>
        
        <div className="field-box">
          <label>Hora Inicio</label>
          <input type="time" name="horaInicio" value={formData.horaInicio} onChange={handleChange} required />
        </div>

        <div className="field-box">
          <label>Hora Fin</label>
          <input type="time" name="horaFin" value={formData.horaFin} onChange={handleChange} required />
        </div>

        <div className="field-box">
          <label>Curso Asignado</label>
          <select name="cursoId" value={formData.cursoId} onChange={handleChange} required>
            {cursos.map(c => (
              <option key={c.id} value={c.id}>{c.nombre} (ID: {c.id})</option>
            ))}
          </select>
        </div>
        
        <div className="form-actions-row">
          <button type="submit" className={`btn-blue-main ${esEdicion ? 'btn-update' : 'btn-create'}`}>
            {esEdicion ? 'Actualizar Bloque' : 'Guardar Horario'}
          </button>
          {esEdicion && (
            <button type="button" className="btn-cancel-gray" onClick={onSuccess}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default FormularioHorario;