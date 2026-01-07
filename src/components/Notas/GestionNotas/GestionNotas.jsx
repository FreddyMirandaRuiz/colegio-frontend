import React, { useState, useEffect } from "react";
import { 
    getCursos,
    getSecciones,
    getAlumnosPorCurso,
    getNotasPorCursoYBimestre,
    saveNota 
} from "../../../services/notasService";
import "./GestionNotas.css";

const BIMESTRES = ['I', 'II', 'III', 'IV'];

function GestionNotas() {
    const [cursos, setCursos] = useState([]);
    const [secciones, setSecciones] = useState([]);
    const [cursoSeleccionadoId, setCursoSeleccionadoId] = useState('');
    const [seccionSeleccionadaId, setSeccionSeleccionadaId] = useState('');
    const [bimestreSeleccionado, setBimestreSeleccionado] = useState(BIMESTRES[0]);
    
    const [registrosNotas, setRegistrosNotas] = useState([]); 
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [cambiosPendientes, setCambiosPendientes] = useState(false);

    useEffect(() => {
        const loadInitialData = async () => {
            try {
                const [cursosData, seccionesData] = await Promise.all([getCursos(), getSecciones()]);
                setCursos(cursosData);
                setSecciones(seccionesData);
                if (cursosData.length > 0) setCursoSeleccionadoId(cursosData[0].id);
                if (seccionesData.length > 0) setSeccionSeleccionadaId(seccionesData[0].id);
            } catch (err) {
                setEsError(true);
                setMensaje("❌ Error al conectar con el servidor.");
            }
        };
        loadInitialData();
    }, []);

    const handleFiltrar = async (e) => {
        if (e) e.preventDefault();
        setMensaje(null);
        setEsError(false);
        setCargando(true);
        setCambiosPendientes(false);
        
        try {
            const notasExistentes = await getNotasPorCursoYBimestre(cursoSeleccionadoId, bimestreSeleccionado, seccionSeleccionadaId);
            const seccion = secciones.find(s => s.id === seccionSeleccionadaId);
            const curso = cursos.find(c => c.id === cursoSeleccionadoId);

            if (notasExistentes.length > 0) {
                setMensaje(`✅ Notas cargadas para ${seccion.nombre}.`);
                setRegistrosNotas(notasExistentes.map(n => ({ ...n, seccionNombre: seccion.nombre })));
            } else {
                setMensaje(`⚠️ No hay registros. Generando lista de alumnos...`);
                const alumnos = await getAlumnosPorCurso(cursoSeleccionadoId); 
                const iniciales = alumnos.map(a => ({
                    id: null,
                    alumnoId: a.id,
                    alumnoNombreCompleto: `${a.nombres} ${a.apellidos}`,
                    cursoId: cursoSeleccionadoId,
                    cursoNombre: curso?.nombre,
                    seccionId: seccionSeleccionadaId,
                    seccionNombre: seccion.nombre,
                    bimestre: bimestreSeleccionado,
                    valor: 0.0
                }));
                setRegistrosNotas(iniciales);
            }
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const handleNotaChange = (index, valorString) => {
        let valor = parseFloat(valorString);
        if (isNaN(valor)) valor = 0;
        if (valor < 0) valor = 0;
        if (valor > 20) valor = 20;
        
        const nuevosRegistros = [...registrosNotas];
        nuevosRegistros[index].valor = valor; 
        setRegistrosNotas(nuevosRegistros);
        setCambiosPendientes(true);
    };

    const handleGuardarRegistro = async (registro, index) => {
        setCargando(true);
        try {
            const isUpdate = registro.id !== null;
            const saved = await saveNota({
                alumnoId: registro.alumnoId,
                cursoId: registro.cursoId,
                seccionId: registro.seccionId,
                bimestre: registro.bimestre,
                valor: registro.valor,
                id: registro.id 
            }, isUpdate);

            const nuevosRegistros = [...registrosNotas];
            nuevosRegistros[index].id = saved.id;
            setRegistrosNotas(nuevosRegistros);
            setMensaje(`✅ Nota de ${registro.alumnoNombreCompleto} guardada.`);
            
            if (nuevosRegistros.every(r => r.id !== null)) setCambiosPendientes(false);
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error al guardar nota: ${err.message}`);
        } finally {
            setCargando(false);
        }
    };

    const getNotaStyle = (nota) => {
        if (nota < 10.5) return 'nota-roja';
        if (nota < 15) return 'nota-amarilla';
        return 'nota-verde';
    };

    return (
        <div className="gestion-notas-container">
            <div className="notas-filter-card">
                <form onSubmit={handleFiltrar} className="notas-filter-grid">
                    <div className="filter-item">
                        <label>Asignatura</label>
                        <select value={cursoSeleccionadoId} onChange={(e) => setCursoSeleccionadoId(Number(e.target.value))}>
                            {cursos.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                        </select>
                    </div>
                    <div className="filter-item">
                        <label>Sección</label>
                        <select value={seccionSeleccionadaId} onChange={(e) => setSeccionSeleccionadaId(Number(e.target.value))}>
                            {secciones.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                        </select>
                    </div>
                    <div className="filter-item">
                        <label>Periodo</label>
                        <select value={bimestreSeleccionado} onChange={(e) => setBimestreSeleccionado(e.target.value)}>
                            {BIMESTRES.map(b => <option key={b} value={b}>{b} Bimestre</option>)}
                        </select>
                    </div>
                    <button type="submit" className="btn-load-notas" disabled={cargando}>
                        {cargando ? 'Cargando...' : 'Ver Registro'}
                    </button>
                </form>
            </div>

            {mensaje && <div className={`notas-toast ${esError ? 'error' : 'success'}`}>{mensaje}</div>}
            {cambiosPendientes && <div className="notas-warning">⚠️ Tienes cambios sin guardar en la lista</div>}

            {registrosNotas.length > 0 && (
                <div className="notas-table-wrapper">
                    <table className="notas-table">
                        <thead>
                            <tr>
                                <th>Estudiante</th>
                                <th className="text-center">Calificación (0-20)</th>
                                <th className="text-center">Estado</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registrosNotas.map((reg, idx) => (
                                <tr key={reg.alumnoId}>
                                    <td className="alumn-name">{reg.alumnoNombreCompleto}</td>
                                    <td className="text-center">
                                        <input 
                                            type="number" 
                                            step="0.1"
                                            className={`input-nota ${getNotaStyle(reg.valor)}`}
                                            value={reg.valor}
                                            onChange={(e) => handleNotaChange(idx, e.target.value)}
                                        />
                                    </td>
                                    <td className="text-center">
                                        <span className={`status-badge ${getNotaStyle(reg.valor)}`}>
                                            {reg.valor < 10.5 ? 'Reprobado' : 'Aprobado'}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <button 
                                            className={`btn-save-nota ${reg.id ? 'is-update' : 'is-new'}`}
                                            onClick={() => handleGuardarRegistro(reg, idx)}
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

export default GestionNotas;