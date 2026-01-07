import React, { useState, useEffect } from "react";
import { getCursos, getSecciones } from "../../services/asignacionesService"; 
import { getReporteDesaprobados } from "../../services/reporteService";
import "./ReporteDesaprobados.css";

function ReporteDesaprobados() {
    const [cursos, setCursos] = useState([]);
    const [secciones, setSecciones] = useState([]);
    const [reporte, setReporte] = useState([]);
    
    const [cursoId, setCursoId] = useState('');
    const [seccionId, setSeccionId] = useState('');
    
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);

    useEffect(() => {
        const loadDependencies = async () => {
            try {
                const [cursosData, seccionesData] = await Promise.all([
                    getCursos(),
                    getSecciones(),
                ]);
                setCursos(cursosData);
                setSecciones(seccionesData);
                
                if (cursosData.length > 0) setCursoId(cursosData[0].id);
                if (seccionesData.length > 0) setSeccionId(seccionesData[0].id);
            } catch (err) {
                setEsError(true);
                setMensaje(`❌ Error de conexión: ${err.message}`);
            }
        };
        loadDependencies();
    }, []);

    const handleGenerarReporte = async (e) => {
        e.preventDefault();
        if (!cursoId || !seccionId) return;

        setCargando(true);
        setMensaje(null);
        setEsError(false);
        setReporte([]);

        try {
            const data = await getReporteDesaprobados(cursoId, seccionId);
            setReporte(data);
            
            if (data.length === 0) {
                setMensaje('🌟 ¡Excelente! No se registran alumnos desaprobados en esta selección.');
            } else {
                setMensaje(`Se han identificado ${data.length} alumnos en situación de riesgo.`);
            }
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error al procesar datos: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="reporte-danger-container">
            <header className="danger-header">
                <div className="danger-icon-title">
                    <span className="warning-symbol">⚠️</span>
                    <div>
                        <h2>Reporte de Alerta Académica</h2>
                        <p>Identificación de estudiantes con promedio inferior a 10.5</p>
                    </div>
                </div>
            </header>

            <div className="danger-filter-card">
                <form onSubmit={handleGenerarReporte} className="danger-form">
                    <div className="danger-input">
                        <label>Materia</label>
                        <select value={cursoId} onChange={(e) => setCursoId(e.target.value)}>
                            {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                        </select>
                    </div>

                    <div className="danger-input">
                        <label>Grado / Sección</label>
                        <select value={seccionId} onChange={(e) => setSeccionId(e.target.value)}>
                            {secciones.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                        </select>
                    </div>

                    <button type="submit" className="btn-danger-search" disabled={cargando}>
                        {cargando ? 'Analizando...' : 'Ver Alumnos en Riesgo'}
                    </button>
                </form>
            </div>

            {mensaje && (
                <div className={`danger-alert-box ${esError ? 'err' : reporte.length > 0 ? 'warning' : 'success'}`}>
                    {mensaje}
                </div>
            )}

            {reporte.length > 0 && (
                <div className="danger-results-area">
                    <div className="danger-table-header">
                        <h3>Lista de Atención Prioritaria</h3>
                        <span className="count-tag">{reporte.length} Estudiantes</span>
                    </div>
                    
                    <table className="danger-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Nombre Completo</th>
                                <th className="center">Promedio Actual</th>
                                <th className="center">Situación</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reporte.map((r, index) => (
                                <tr key={r.alumnoId} className="danger-row">
                                    <td className="dim">{index + 1}</td>
                                    <td className="danger-student-name">{r.alumnoNombreCompleto}</td>
                                    <td className="center">
                                        <span className="danger-score">{r.promedio.toFixed(1)}</span>
                                    </td>
                                    <td className="center">
                                        <span className="danger-status-badge">{r.estadoAprobacion}</span>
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

export default ReporteDesaprobados;