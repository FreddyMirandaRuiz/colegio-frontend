import React, { useState, useEffect } from "react";
import { getMatriculas, deleteMatricula } from "../../../services/matriculasService";
import "./ListaMatriculas.css";

function ListaMatriculas({ recargarKey, onEdit }) {
  const [matriculas, setMatriculas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarMatriculas = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getMatriculas();
      setMatriculas(data);
    } catch (err) {
      setError(`Error al cargar registros: ${err.message}`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarMatriculas();
  }, [recargarKey]);

  const handleDelete = async (id, alumnoNombre, cursoNombre) => {
    if (!window.confirm(`¿Eliminar matrícula de ${alumnoNombre} en ${cursoNombre}?`)) {
      return;
    }
    try {
      await deleteMatricula(id);
      setMatriculas(prev => prev.filter(m => m.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="matriculas-loader">
      <div className="spinner-gold"></div>
      <p>Sincronizando registros académicos...</p>
    </div>
  );

  if (error) return <div className="error-card-dark">{error}</div>;

  return (
    <div className="lista-matriculas-container">
      <div className="list-header">
        <h3>📋 Historial de Inscripciones</h3>
        <span className="total-badge">{matriculas.length} Registros</span>
      </div>

      {matriculas.length === 0 ? (
        <div className="empty-state-dark">No hay matrículas activas en el sistema.</div>
      ) : (
        <div className="table-wrapper-dark">
          <table className="matriculas-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Estudiante</th>
                <th>Curso / Materia</th>
                <th>Fecha Registro</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {matriculas.map((m) => (
                <tr key={m.id}>
                  <td className="id-col">#{m.id}</td>
                  <td className="student-col">
                    <div className="main-text">{m.alumnoNombre}</div>
                    <small className="sub-text">ID Alumno: {m.alumnoId}</small>
                  </td>
                  <td className="course-col">
                    <div className="main-text">{m.cursoNombre}</div>
                    <small className="sub-text">Créditos: {m.cursoCreditos || 'N/A'}</small>
                  </td>
                  <td>{m.fechaMatricula}</td>
                  <td className="text-center">
                    <span className={`status-pill ${m.estado.toLowerCase()}`}>
                      {m.estado}
                    </span>
                  </td>
                  <td className="actions-col">
                    <button className="btn-table-gold edit" onClick={() => onEdit(m)}>
                      Editar
                    </button>
                    <button className="btn-table-gold delete" onClick={() => handleDelete(m.id, m.alumnoNombre, m.cursoNombre)}>
                      Eliminar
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

export default ListaMatriculas;