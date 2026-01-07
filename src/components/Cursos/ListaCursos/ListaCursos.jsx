import React, { useState, useEffect } from 'react';
import { getCursos, deleteCurso } from "../../../services/cursosService";
import "./ListaCursos.css";

function ListaCursos({ recargarKey, onEdit }) {
  const [cursos, setCursos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarCursos = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getCursos();
      setCursos(data);
    } catch (err) {
      setError(`Error al cargar cursos: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarCursos();
  }, [recargarKey]);

  const handleDelete = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de eliminar el curso '${nombre}'?`)) {
      return;
    }
    try {
      await deleteCurso(id);
      setCursos(prev => prev.filter(c => c.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="list-status-dark">
      <div className="loader-purple"></div>
      <p>Obteniendo malla curricular...</p>
    </div>
  );

  if (error) return (
    <div className="list-status-dark error-border">
      <p>{error}</p>
      <button onClick={cargarCursos} className="btn-retry-purple">Reintentar</button>
    </div>
  );

  return (
    <div className="cursos-list-wrapper">
      <div className="list-info">
        <h3>📊 Cursos Disponibles</h3>
        <span className="count-badge">{cursos.length} Materias</span>
      </div>

      {cursos.length === 0 ? (
        <p className="empty-text">No hay cursos registrados actualmente.</p>
      ) : (
        <div className="table-responsive">
          <table className="cursos-table-dark">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Descripción</th>
                <th className="text-center">Créditos</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cursos.map((curso) => (
                <tr key={curso.id}>
                  <td className="id-tag">#{curso.id}</td>
                  <td className="name-cell">{curso.nombre}</td>
                  <td className="desc-cell">
                    {curso.descripcion.length > 60 
                      ? `${curso.descripcion.substring(0, 60)}...` 
                      : curso.descripcion}
                  </td>
                  <td className="text-center">
                    <span className="credits-chip">{curso.creditos} pts</span>
                  </td>
                  <td className="actions-cell">
                    <button className="btn-icon edit" onClick={() => onEdit(curso)} title="Editar">
                      Editar
                    </button>
                    <button className="btn-icon delete" onClick={() => handleDelete(curso.id, curso.nombre)} title="Eliminar">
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

export default ListaCursos;