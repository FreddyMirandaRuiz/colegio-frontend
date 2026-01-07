import React, { useState, useEffect } from "react";
import { getDocentes, deleteDocente } from "../../../services/docentesService";
import "./ListaDocente.css";

function ListaDocentes({ recargarKey, onEdit }) {
  const [docentes, setDocentes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarDocentes = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getDocentes();
      setDocentes(data);
    } catch (err) {
      setError(`Error al cargar docentes: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDocentes();
  }, [recargarKey]); 

  const handleDelete = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de que quieres eliminar al docente ${nombre}?`)) {
      return;
    }
    try {
      await deleteDocente(id);
      setDocentes(prev => prev.filter(a => a.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="docentes-status loading">
      <div className="spinner-cyan"></div>
      <p>Sincronizando con el servidor...</p>
    </div>
  );

  if (error) return (
    <div className="docentes-status error-box">
      <p>🚨 {error}</p>
      <button onClick={cargarDocentes} className="btn-retry-dark">Reintentar Conexión</button>
    </div>
  );

  return (
    <div className="lista-docentes-wrapper">
      <div className="lista-header-info">
        <h3>📊 Listado de Personal Docente</h3>
        <span className="docente-count-tag">{docentes.length} Docentes Activos</span>
      </div>

      {docentes.length === 0 ? (
        <div className="empty-state">
          <p>⚠️ No se encontraron registros de docentes.</p>
        </div>
      ) : (
        <div className="table-responsive-dark">
          <table className="docentes-table-dark">
            <thead>
              <tr>
                <th>ID</th>
                <th>Docente</th>
                <th>DNI</th>
                <th>Especialidad</th>
                <th>Contacto</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {docentes.map((docente) => (
                <tr key={docente.id}>
                  <td className="id-cell">#{docente.id}</td>
                  <td className="name-cell">{docente.nombres} {docente.apellidos}</td>
                  <td>{docente.dni}</td>
                  <td><span className="especialidad-tag">{docente.especialidad}</span></td>
                  <td className="contact-cell">
                    <div>📧 {docente.correo}</div>
                    <div>📞 {docente.telefono}</div>
                  </td>
                  <td className="actions-cell">
                    <button className="btn-table edit" onClick={() => onEdit(docente)} title="Editar">
                      Editar
                    </button>
                    <button className="btn-table delete" onClick={() => handleDelete(docente.id, docente.nombres)} title="Eliminar">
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

export default ListaDocentes;