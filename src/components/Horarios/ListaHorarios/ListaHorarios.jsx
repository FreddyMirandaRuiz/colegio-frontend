import React, { useState, useEffect } from "react";
import { getHorarios, deleteHorario } from "../../../services/horariosService";
import "./ListaHorarios.css";

function ListaHorarios({ recargarKey, onEdit }) {
  const [horarios, setHorarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarHorarios = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getHorarios();
      // Ordenar por día opcionalmente aquí
      setHorarios(data);
    } catch (err) {
      setError(`Error al cargar horarios: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarHorarios();
  }, [recargarKey]);

  const handleDelete = async (id, nombreCurso, dia) => {
    if (!window.confirm(`¿Eliminar el horario del ${dia} para ${nombreCurso}?`)) {
      return;
    }
    try {
      await deleteHorario(id);
      setHorarios(prev => prev.filter(h => h.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="horarios-loading">
      <div className="loader-bar-blue"></div>
      <p>Cargando cronograma...</p>
    </div>
  );

  if (error) return <div className="error-box-dark">{error}</div>;

  return (
    <div className="horarios-list-container">
      <div className="list-top-info">
        <h3>🗓️ Cronograma Académico</h3>
        <span className="badge-blue">{horarios.length} Sesiones</span>
      </div>

      {horarios.length === 0 ? (
        <div className="empty-msg">No hay horarios registrados para este periodo.</div>
      ) : (
        <div className="table-responsive-dark">
          <table className="horarios-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Curso</th>
                <th>Día</th>
                <th>Franja Horaria</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {horarios.map((h) => (
                <tr key={h.id}>
                  <td className="id-cell">#{h.id}</td>
                  <td className="course-name-cell">{h.nombreCurso}</td>
                  <td>
                    <span className={`day-tag ${h.dia.toLowerCase().replace('é', 'e')}`}>
                      {h.dia}
                    </span>
                  </td>
                  <td>
                    <div className="time-range">
                      <span className="time-start">{h.horaInicio}</span>
                      <span className="time-divider">→</span>
                      <span className="time-end">{h.horaFin}</span>
                    </div>
                  </td>
                  <td className="actions-cell-horarios">
                    <button className="btn-action edit" onClick={() => onEdit(h)}>
                      Editar
                    </button>
                    <button className="btn-action delete" onClick={() => handleDelete(h.id, h.nombreCurso, h.dia)}>
                      Borrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ListaHorarios;