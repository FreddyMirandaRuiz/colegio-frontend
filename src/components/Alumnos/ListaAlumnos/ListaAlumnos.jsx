import React, { useState, useEffect } from "react";
import { getAlumnos, deleteAlumno } from "../../../services/alumnosService";
import "./ListaAlumnos.css"; 

function ListaAlumnos({ recargarKey, onEdit }) {
  const [alumnos, setAlumnos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarAlumnos = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getAlumnos();
      setAlumnos(data);
    } catch (err) {
      setError(`Error al cargar alumnos: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarAlumnos();
  }, [recargarKey]);

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este alumno?')) {
      return;
    }
    try {
      await deleteAlumno(id);
      setAlumnos(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      setError(`Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="list-status loading">
      <div className="spinner"></div>
      <p>Cargando datos de alumnos...</p>
    </div>
  );

  if (error) return (
    <div className="list-status error">
      <p>🚨 Error de Conexión: {error}</p>
      <button onClick={cargarAlumnos} className="btn-retry">Reintentar</button>
    </div>
  );

  return (
    <div className="lista-container">
      <div className="lista-header">
        <h3>📊 Listado de Alumnos</h3>
        <span className="badge-count">{alumnos.length} Registrados</span>
      </div>

      <div className="table-responsive">
        {alumnos.length === 0 ? (
          <p className="empty-msg">No se encontraron alumnos registrados.</p>
        ) : (
          <table className="colegio-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombres y Apellidos</th>
                <th>DNI</th>
                <th>F. Nacimiento</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {alumnos.map((alumno) => (
                <tr key={alumno.id}>
                  <td><span className="id-tag">#{alumno.id}</span></td>
                  <td className="bold">{alumno.nombres} {alumno.apellidos}</td>
                  <td>{alumno.dni}</td>
                  <td>{alumno.fechaNacimiento}</td>
                  <td className="actions-cell">
                    <button className="btn-action edit" onClick={() => onEdit(alumno)} title="Editar">
                      ✏️
                    </button>
                    <button className="btn-action delete" onClick={() => handleDelete(alumno.id)} title="Eliminar">
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default ListaAlumnos;