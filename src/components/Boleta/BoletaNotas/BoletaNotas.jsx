import React, { useState, useEffect } from "react";
import { getAlumnos } from "../../../services/alumnosService";
import { getNotasPorAlumno } from "../../../services/notasService";
import "./BoletaNotas.css";

const BIMESTRES = ['I', 'II', 'III', 'IV'];

function BoletaNotas() {
    const [alumnos, setAlumnos] = useState([]);
    const [alumnoSeleccionadoId, setAlumnoSeleccionadoId] = useState('');
    const [boleta, setBoleta] = useState({});
    const [alumnoNombre, setAlumnoNombre] = useState('');
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);
    const [cargando, setCargando] = useState(false);

    useEffect(() => {
        const loadAlumnos = async () => {
            try {
                const data = await getAlumnos();
                setAlumnos(data);
                if (data.length > 0) setAlumnoSeleccionadoId(data[0].id);
            } catch (err) {
                setEsError(true);
                setMensaje("❌ Error al cargar la lista de alumnos.");
            }
        };
        loadAlumnos();
    }, []);

    const agruparNotasPorCurso = (notas) => {
        const boletaAgrupada = {};
        notas.forEach(nota => {
            const cursoNombre = nota.cursoNombre;
            const bimestre = nota.bimestre;
            const valor = nota.valor; 

            if (!boletaAgrupada[cursoNombre]) {
                boletaAgrupada[cursoNombre] = {};
            }
            boletaAgrupada[cursoNombre][bimestre] = valor; 
        });
        return boletaAgrupada;
    };

    const handleCargarBoleta = async (e) => {
        if (e) e.preventDefault();
        if (!alumnoSeleccionadoId) return;

        setMensaje(null);
        setEsError(false);
        setCargando(true);
        setBoleta({});
        
        try {
            const idToSearch = parseInt(alumnoSeleccionadoId);
            const alumno = alumnos.find(a => a.id === idToSearch);
            setAlumnoNombre(alumno ? `${alumno.nombres} ${alumno.apellidos}` : 'Alumno');

            const notasData = await getNotasPorAlumno(idToSearch);
            
            if (notasData.length === 0) {
                setMensaje(`ℹ️ El alumno no registra notas en el sistema.`);
            } else {
                const agrupadas = agruparNotasPorCurso(notasData);
                setBoleta(agrupadas);
                setMensaje(`✅ Reporte generado correctamente.`);
            }
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error al procesar boleta: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const getNotaColorClass = (nota) => {
        if (nota === undefined || nota === null) return 'nota-vacia';
        return nota < 10.5 ? 'nota-reprobada' : 'nota-aprobada';
    };

    return (
        <div className="boleta-container">
            <div className="boleta-search-card">
                <form onSubmit={handleCargarBoleta} className="boleta-form">
                    <div className="search-group">
                        <label>Seleccionar Estudiante</label>
                        <select 
                            value={alumnoSeleccionadoId} 
                            onChange={(e) => setAlumnoSeleccionadoId(e.target.value)}
                        >
                            {alumnos.map(a => (
                                <option key={a.id} value={a.id}>{a.apellidos}, {a.nombres}</option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" className="btn-generate" disabled={cargando}>
                        {cargando ? 'Generando...' : 'Obtener Reporte'}
                    </button>
                </form>
            </div>

            {mensaje && <div className={`boleta-alert ${esError ? 'error' : 'success'}`}>{mensaje}</div>}

            {Object.keys(boleta).length > 0 && (
                <div className="boleta-report-sheet">
                    <div className="report-header">
                        <div className="report-title">
                            <h2>BOLETA DE CALIFICACIONES</h2>
                            <p>Estudiante: <strong>{alumnoNombre}</strong></p>
                        </div>
                        <div className="report-stamp">OFICIAL</div>
                    </div>
                    
                    <table className="boleta-table">
                        <thead>
                            <tr>
                                <th className="course-col">Área / Curso</th>
                                {BIMESTRES.map(b => <th key={b} className="bim-col">Bim. {b}</th>)}
                                <th className="avg-col">Prom.</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(boleta).map(([curso, notasBimestre]) => {
                                const notasExistentes = Object.values(notasBimestre);
                                const promedio = notasExistentes.length > 0 
                                    ? (notasExistentes.reduce((a, b) => a + b, 0) / notasExistentes.length).toFixed(1)
                                    : '-';

                                return (
                                    <tr key={curso}>
                                        <td className="course-name">{curso}</td>
                                        {BIMESTRES.map(b => {
                                            const nota = notasBimestre[b];
                                            return (
                                                <td key={b} className={`nota-cell ${getNotaColorClass(nota)}`}>
                                                    {nota !== undefined ? nota.toFixed(1) : '-'}
                                                </td>
                                            );
                                        })}
                                        <td className="avg-cell">{promedio}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    
                    <div className="boleta-legend">
                        <span><i className="dot red"></i> Desaprobado (&lt; 10.5)</span>
                        <span><i className="dot green"></i> Aprobado</span>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BoletaNotas;