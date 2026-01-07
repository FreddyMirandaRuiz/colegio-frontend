import React, { useState, useEffect } from "react";
import { 
    getCursosParaAsistencia,
    getAsistenciaPorCursoYFecha,
    saveAsistencia,
    getAlumnosPorCurso 
} from "../../../services/asistenciaService";
import "./TomarAsistencia.css";

const ESTADOS = ['PRESENTE', 'AUSENTE', 'TARDANZA'];
const getTodayDate = () => new Date().toISOString().split('T')[0];

function TomarAsistencia() {
    const [cursos, setCursos] = useState([]);
    const [cursoSeleccionadoId, setCursoSeleccionadoId] = useState('');
    const [fechaSeleccionada, setFechaSeleccionada] = useState(getTodayDate());
    const [registrosAsistencia, setRegistrosAsistencia] = useState([]); 
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        const loadCursos = async () => {
            try {
                const data = await getCursosParaAsistencia();
                setCursos(data);
                if (data.length > 0) setCursoSeleccionadoId(data[0].id);
            } catch (err) {
                setEsError(true);
                setMensaje("❌ Error al cargar lista de cursos.");
            }
        };
        loadCursos();
    }, []);

    const cargarAlumnosActivos = async (cursoId) => {
        const alumnos = await getAlumnosPorCurso(cursoId);
        const curso = cursos.find(c => c.id === cursoId);
        return alumnos.map(alumno => ({
            id: null,
            alumnoId: alumno.id,
            alumnoNombreCompleto: `${alumno.nombres} ${alumno.apellidos}`, 
            cursoId: cursoId,
            cursoNombre: curso ? curso.nombre : 'Desconocido',
            fecha: fechaSeleccionada,
            estado: 'PRESENTE'
        }));
    };

    const handleFiltrar = async (e) => {
        if (e) e.preventDefault();
        setMensaje(null);
        setEsError(false);
        setCargando(true);
        
        try {
            const data = await getAsistenciaPorCursoYFecha(cursoSeleccionadoId, fechaSeleccionada);
            if (data.length === 0) {
                setMensaje(`ℹ️ Nueva lista generada para hoy.`);
                const iniciales = await cargarAlumnosActivos(cursoSeleccionadoId);
                setRegistrosAsistencia(iniciales);
            } else {
                setMensaje(`✅ Registros cargados con éxito.`);
                setRegistrosAsistencia(data);
            }
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const handleEstadoChange = (index, nuevoEstado) => {
        const nuevosRegistros = [...registrosAsistencia];
        nuevosRegistros[index].estado = nuevoEstado;
        setRegistrosAsistencia(nuevosRegistros);
    };

    const handleGuardarRegistro = async (registro, index) => {
        setCargando(true);
        try {
            const isUpdate = registro.id !== null;
            const saved = await saveAsistencia({
                alumnoId: registro.alumnoId,
                cursoId: registro.cursoId,
                fecha: registro.fecha,
                estado: registro.estado,
                id: registro.id 
            }, isUpdate);

            const nuevosRegistros = [...registrosAsistencia];
            nuevosRegistros[index].id = saved.id;
            setRegistrosAsistencia(nuevosRegistros);
            setMensaje(`✅ ${registro.alumnoNombreCompleto} guardado.`);
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error al guardar: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const getEstadoColor = (estado) => {
        switch(estado) {
            case 'PRESENTE': return '#4CAF50';
            case 'AUSENTE': return '#f44336';
            case 'TARDANZA': return '#ffc107';
            default: return '#ccc';
        }
    };

    return (
        <div className="asistencia-card">
            <div className="asistencia-filter-panel">
                <h3>🔍 Selección de Clase</h3>
                <form onSubmit={handleFiltrar} className="asistencia-filter-form">
                    <div className="asistencia-input-group">
                        <label>Curso / Materia</label>
                        <select 
                            value={cursoSeleccionadoId} 
                            onChange={(e) => setCursoSeleccionadoId(parseInt(e.target.value))}
                        >
                            {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                        </select>
                    </div>

                    <div className="asistencia-input-group">
                        <label>Fecha de Clase</label>
                        <input 
                            type="date" 
                            value={fechaSeleccionada} 
                            onChange={(e) => setFechaSeleccionada(e.target.value)} 
                        />
                    </div>

                    <button type="submit" className="btn-fetch" disabled={cargando}>
                        {cargando ? 'Buscando...' : 'Cargar Alumnos'}
                    </button>
                </form>
            </div>

            {mensaje && (
                <div className={`asistencia-alert ${esError ? 'error' : 'success'}`}>
                    {mensaje}
                </div>
            )}

            {registrosAsistencia.length > 0 && (
                <div className="asistencia-table-container">
                    <div className="table-info-header">
                        <h4>Lista de Estudiantes - {registrosAsistencia[0]?.cursoNombre}</h4>
                        <span className="date-badge">{fechaSeleccionada}</span>
                    </div>
                    
                    <table className="asistencia-table">
                        <thead>
                            <tr>
                                <th>Nombre del Alumno</th>
                                <th className="text-center">Estado de Asistencia</th>
                                <th className="text-center">Acción</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registrosAsistencia.map((reg, idx) => (
                                <tr key={reg.alumnoId}>
                                    <td className="student-cell">
                                        <div className="student-avatar">{reg.alumnoNombreCompleto.charAt(0)}</div>
                                        {reg.alumnoNombreCompleto}
                                    </td>
                                    <td>
                                        <div className="select-wrapper">
                                            <select 
                                                value={reg.estado} 
                                                onChange={(e) => handleEstadoChange(idx, e.target.value)}
                                                style={{ borderLeft: `5px solid ${getEstadoColor(reg.estado)}` }}
                                            >
                                                {ESTADOS.map(e => <option key={e} value={e}>{e}</option>)}
                                            </select>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <button 
                                            className={`btn-save-row ${reg.id ? 'update' : 'create'}`}
                                            onClick={() => handleGuardarRegistro(reg, idx)}
                                            disabled={cargando}
                                        >
                                            {reg.id ? 'Actualizar' : 'Registrar'}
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

export default TomarAsistencia;