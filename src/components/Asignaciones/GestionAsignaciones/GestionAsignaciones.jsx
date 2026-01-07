import React, { useState, useEffect, useCallback } from "react";
import { 
    getDocentes, 
    getCursos, 
    getSecciones, 
    getAsignaciones, 
    createAsignacion, 
    toggleAsignacionEstado, 
    deleteAsignacion 
} from "../../../services/asignacionesService";
import "./GestionAsignaciones.css";

function GestionAsignaciones() {
    const [asignaciones, setAsignaciones] = useState([]);
    const [docentes, setDocentes] = useState([]);
    const [cursos, setCursos] = useState([]);
    const [secciones, setSecciones] = useState([]);
    
    const [formData, setFormData] = useState({ docenteId: '', cursoId: '', seccionId: '' });
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);

    const cargarTodo = useCallback(async () => {
        setCargando(true);
        setMensaje(null);
        try {
            const [docData, curData, secData, asigData] = await Promise.all([
                getDocentes(),
                getCursos(),
                getSecciones(),
                getAsignaciones()
            ]);
            
            setDocentes(docData);
            setCursos(curData);
            setSecciones(secData);
            setAsignaciones(asigData);
            
            // Auto-selección inteligente del primer elemento
            setFormData({
                docenteId: docData.length > 0 ? docData[0].id : '',
                cursoId: curData.length > 0 ? curData[0].id : '',
                seccionId: secData.length > 0 ? secData[0].id : ''
            });

        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error de conexión: ${err.message}`);
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        cargarTodo();
    }, [cargarTodo]);

    const handleRegister = async (e) => {
        e.preventDefault();
        setCargando(true);
        setMensaje(null);
        setEsError(false);

        try {
            const nueva = await createAsignacion({
                docenteId: parseInt(formData.docenteId),
                cursoId: parseInt(formData.cursoId),
                seccionId: parseInt(formData.seccionId),
            });
            
            setAsignaciones(prev => [...prev, nueva]);
            setMensaje(`✅ Vinculación exitosa: ${nueva.docenteNombreCompleto}`);
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };
    
    const handleToggleEstado = async (id, estadoActual) => {
        try {
            const updated = await toggleAsignacionEstado(id, !estadoActual);
            setAsignaciones(prev => prev.map(a => a.id === id ? updated : a));
        } catch (err) {
            alert("Error al cambiar estado: " + err.message);
        }
    };
    
    const handleDelete = async (id, nombre) => {
        if (!window.confirm(`¿Eliminar asignación de ${nombre}?`)) return;
        try {
            await deleteAsignacion(id);
            setAsignaciones(prev => prev.filter(a => a.id !== id));
            setMensaje("✅ Asignación eliminada.");
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ No se pudo eliminar: ${err.message}`);
        }
    };

    return (
        <div className="gestion-asignaciones-container">
            {/* Formulario de Registro */}
            <div className="asignacion-card-form">
                <div className="card-header-purple">
                    <span className="icon-circle">➕</span>
                    <h3>Nueva Vinculación Académica</h3>
                </div>
                
                <form onSubmit={handleRegister} className="asignacion-form">
                    <div className="select-group">
                        <label>Docente Responsable</label>
                        <select 
                            value={formData.docenteId} 
                            onChange={(e) => setFormData({ ...formData, docenteId: e.target.value })}
                            disabled={docentes.length === 0}
                        >
                            {docentes.map(d => <option key={d.id} value={d.id}>{d.nombres} {d.apellidos}</option>)}
                        </select>
                    </div>

                    <div className="select-group">
                        <label>Materia / Curso</label>
                        <select 
                            value={formData.cursoId} 
                            onChange={(e) => setFormData({ ...formData, cursoId: e.target.value })}
                            disabled={cursos.length === 0}
                        >
                            {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                        </select>
                    </div>
                    
                    <div className="select-group">
                        <label>Sección / Aula</label>
                        <select 
                            value={formData.seccionId} 
                            onChange={(e) => setFormData({ ...formData, seccionId: e.target.value })}
                            disabled={secciones.length === 0}
                        >
                            {secciones.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                        </select>
                    </div>

                    <button type="submit" className="btn-asignar" disabled={cargando}>
                        {cargando ? 'Procesando...' : 'Vincular Ahora'}
                    </button>
                </form>

                {mensaje && (
                    <div className={`form-feedback ${esError ? 'error' : 'success'}`}>
                        {mensaje}
                    </div>
                )}
            </div>

            {/* Listado */}
            <div className="asignacion-list-section">
                <div className="list-title-row">
                    <h2>Registros Actuales</h2>
                    <span className="badge-purple">{asignaciones.length} Asignaciones</span>
                </div>

                <div className="table-responsive">
                    <table className="table-purple">
                        <thead>
                            <tr>
                                <th>Docente</th>
                                <th>Curso / Materia</th>
                                <th>Sección</th>
                                <th className="text-center">Estado</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {asignaciones.map(a => (
                                <tr key={a.id} className={!a.activo ? 'row-disabled' : ''}>
                                    <td>
                                        <div className="td-docente">
                                            <div className="avatar-small">{a.docenteNombreCompleto.charAt(0)}</div>
                                            {a.docenteNombreCompleto}
                                        </div>
                                    </td>
                                    <td><span className="txt-highlight">{a.cursoNombre}</span></td>
                                    <td>{a.seccionNombre}</td>
                                    <td className="text-center">
                                        <button 
                                            className={`status-pill ${a.activo ? 'on' : 'off'}`}
                                            onClick={() => handleToggleEstado(a.id, a.activo)}
                                        >
                                            {a.activo ? 'ACTIVA' : 'INACTIVA'}
                                        </button>
                                    </td>
                                    <td className="text-center">
                                        <button 
                                            className="btn-icon-delete"
                                            onClick={() => handleDelete(a.id, a.docenteNombreCompleto)}
                                        >
                                            🗑️
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default GestionAsignaciones;