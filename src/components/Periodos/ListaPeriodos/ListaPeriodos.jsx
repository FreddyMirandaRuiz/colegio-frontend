import React, { useState, useEffect } from "react";
import { getPeriodos, deletePeriodo } from "../../../services/periodosService";
import "./ListaPeriodos.css";

function ListaPeriodos({ recargarKey, onEdit }) {
  const [periodos, setPeriodos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const cargarPeriodos = async () => {
    setCargando(true);
    setError(null);
    try {
      const data = await getPeriodos();
      setPeriodos(data);
    } catch (err) {
      setError(`Error al cargar períodos: ${err.message}.`);
      console.error(err);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPeriodos();
  }, [recargarKey]);

  const formatDate = (dateString) => {
    if (!dateString) return '---';
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('es-ES', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const handleDelete = async (id, nombre) => {
    if (!window.confirm(`¿Seguro que deseas eliminar el periodo ${nombre}?`)) return;
    try {
      await deletePeriodo(id);
      setPeriodos(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(`🚨 Error al eliminar: ${err.message}`);
    }
  };

  if (cargando) return (
    <div className="periodos-loading-state">
      <div className="loader-amber-dot"></div>
      <p>Sincronizando cronograma...</p>
    </div>
  );

  if (error) return <div className="periodos-error-msg">{error}</div>;

  return (
    <div className="periodos-list-wrapper">
      <div className="periodos-list-header">
        <h3>📅 Historial de Ciclos Académicos</h3>
        <span className="periodo-count">{periodos.length} Registros</span>
      </div>

      {periodos.length === 0 ? (
        <div className="no-data-card">No hay periodos académicos registrados.</div>
      ) : (
        <div className="table-container-periodos">
          <table className="periodos-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre del Ciclo</th>
                <th>Duración</th>
                <th className="text-center">Estado</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {periodos.map((p) => (
                <tr key={p.id} className={!p.activo ? 'periodo-row-off' : 'periodo-row-on'}>
                  <td className="p-id">#{p.id}</td>
                  <td className="p-name">
                    <strong>{p.nombre}</strong>
                  </td>
                  <td className="p-dates">
                    <div className="date-range-ui">
                      <span>{formatDate(p.fechaInicio)}</span>
                      <span className="arrow-sep">→</span>
                      <span>{formatDate(p.fechaFin)}</span>
                    </div>
                  </td>
                  <td className="text-center">
                    <span className={`p-badge ${p.activo ? 'p-active' : 'p-inactive'}`}>
                      {p.activo ? 'VIGENTE' : 'CERRADO'}
                    </span>
                  </td>
                  <td className="p-actions">
                    <button className="p-btn p-edit" onClick={() => onEdit(p)}>Editar</button>
                    <button className="p-btn p-delete" onClick={() => handleDelete(p.id, p.nombre)}>Borrar</button>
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

export default ListaPeriodos;