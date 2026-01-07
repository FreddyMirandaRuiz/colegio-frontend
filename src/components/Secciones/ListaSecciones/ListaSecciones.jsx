import React, { useState, useEffect } from "react";
import { getSecciones, deleteSeccion } from "../../../services/seccionesService";
import "./ListaSecciones.css";

function ListaSecciones({ recargarKey, onEdit }) {
  const [secciones, setSecciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarSecciones = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getSecciones();
      setSecciones(data);
    } catch (err) {
      setError(`Error al cargar secciones: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarSecciones();
  }, [recargarKey]);

  const handleDelete = async (id, nombre) => {
    if (!window.confirm(`¿Estás seguro de que quieres eliminar la sección ${nombre}?`)) {
      return;
    }
    try {
      await deleteSeccion(id);
      setSecciones(prev => prev.filter(s => s.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="secciones-loader">
      <div className="spinner-emerald"></div>
      <p>Consultando infraestructura escolar...</p>
    </div>
  );

  if (error) return <div className="error-alert-dark">{error}</div>;

  return (
    <div className="lista-secciones-wrapper">
      <div className="lista-header-row">
        <h3>📋 Estructura de Secciones</h3>
        <span className="count-badge">{secciones.length} Grupos</span>
      </div>

      {secciones.length === 0 ? (
        <div className="empty-secciones">No hay secciones configuradas actualmente.</div>
      ) : (
        <div className="table-scroll-container">
          <table className="secciones-table-dark">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre de Sección</th>
                <th>Nivel / Grado</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {secciones.map((s) => (
                <tr key={s.id} className={!s.activo ? 'row-inactive' : ''}>
                  <td className="id-field">#{s.id}</td>
                  <td className="name-field">
                    <strong>{s.nombre}</strong>
                  </td>
                  <td>
                    <span className="grado-pill">Grado {s.grado}</span>
                  </td>
                  <td className="text-center">
                    <span className={`status-tag ${s.activo ? 'active' : 'inactive'}`}>
                      {s.activo ? 'ACTIVO' : 'INACTIVO'}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button className="btn-table edit" onClick={() => onEdit(s)}>
                      Editar
                    </button>
                    <button className="btn-table delete" onClick={() => handleDelete(s.id, s.nombre)}>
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

export default ListaSecciones;