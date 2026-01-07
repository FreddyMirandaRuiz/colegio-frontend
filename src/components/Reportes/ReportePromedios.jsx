import React, { useState, useEffect } from "react";
import { getCursos, getSecciones } from "../../services/asignacionesService"; 
import { getReportePromedios } from "../../services/reporteService";
import "./ReportePromedios.css";

function ReportePromedios() {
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
                setMensaje(`❌ Error al conectar con servicios: ${err.message}`);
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
            const data = await getReportePromedios(cursoId, seccionId);
            setReporte(data);
            if (data.length === 0) {
                setMensaje('ℹ️ No se encontraron registros para esta selección.');
            }
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="reporte-promedios-container">
            <header className="reporte-header">
                <h2>📈 Análisis de Rendimiento Académico</h2>
                <p>Consulta de promedios ponderados y estados de aprobación por aula.</p>
            </header>

            <div className="filtro-reporte-card">
                <form onSubmit={handleGenerarReporte} className="filtro-grid">
                    <div className="input-group">
                        <label>Asignatura</label>
                        <select 
                            value={cursoId} 
                            onChange={(e) => setCursoId(e.target.value)} 
                            disabled={cargando}
                        >
                            {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                        </select>
                    </div>

                    <div className="input-group">
                        <label>Sección / Aula</label>
                        <select 
                            value={seccionId} 
                            onChange={(e) => setSeccionId(e.target.value)} 
                            disabled={cargando}
                        >
                            {secciones.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                        </select>
                    </div>

                    <button type="submit" className="btn-generar" disabled={cargando}>
                        {cargando ? 'Procesando...' : 'Generar Análisis'}
                    </button>
                </form>
            </div>

            {mensaje && (
                <div className={`alerta-reporte ${esError ? 'error' : 'info'}`}>
                    {mensaje}
                </div>
            )}

            {reporte.length > 0 && (
                <div className="tabla-reporte-wrapper">
                    <div className="tabla-info-top">
                        <span><strong>Curso:</strong> {reporte[0].cursoNombre}</span>
                        <span><strong>Sección:</strong> {reporte[0].seccionNombre}</span>
                    </div>
                    <table className="tabla-reporte">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Nombre del Estudiante</th>
                                <th className="text-center">Promedio Final</th>
                                <th className="text-center">Condición</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reporte.map((r, index) => (
                                <tr key={r.alumnoId}>
                                    <td className="text-muted">{index + 1}</td>
                                    <td className="alumno-nombre">{r.alumnoNombreCompleto}</td>
                                    <td className="text-center">
                                        <span className={`promedio-pill ${r.promedio >= 10.5 ? 'alto' : 'bajo'}`}>
                                            {r.promedio.toFixed(1)}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <span className={`badge-estado ${r.estadoAprobacion === 'APROBADO' ? 'success' : 'danger'}`}>
                                            {r.estadoAprobacion}
                                        </span>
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

export default ReportePromedios;