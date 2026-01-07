import React, { useState, useEffect } from "react";
import { createPeriodo, updatePeriodo } from "../../../services/periodosService";
import "./FormularioPeriodo.css";

// Auxiliares para fechas por defecto
const getTodayDate = () => new Date().toISOString().split('T')[0];
const getFutureDate = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
};

const initialFormData = {
    nombre: '',
    fechaInicio: getTodayDate(),
    fechaFin: getFutureDate(120), // 4 meses de duración estimada
    activo: true, 
};

function FormularioPeriodo({ periodoAEditar, onSuccess }) {
    const [formData, setFormData] = useState(initialFormData);
    const [mensaje, setMensaje] = useState(null);
    const [esError, setEsError] = useState(false);
    
    const esEdicion = !!(periodoAEditar && periodoAEditar.id);

    useEffect(() => {
        if (esEdicion) {
            setFormData({
                id: periodoAEditar.id,
                nombre: periodoAEditar.nombre,
                fechaInicio: periodoAEditar.fechaInicio,
                fechaFin: periodoAEditar.fechaFin,
                activo: periodoAEditar.activo,
            });
            setMensaje(null);
        } else {
            setFormData(initialFormData);
        }
    }, [periodoAEditar, esEdicion]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ 
            ...prev, 
            [name]: type === 'checkbox' ? checked : value 
        }));
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje(null);
        setEsError(false);
        
        // --- Validaciones Críticas ---
        if (new Date(formData.fechaInicio) >= new Date(formData.fechaFin)) {
            setEsError(true);
            setMensaje("❌ Error: La fecha de cierre debe ser posterior a la de inicio.");
            return;
        }

        try {
            if (esEdicion) {
                await updatePeriodo(formData.id, formData);
                setMensaje(`✅ Período "${formData.nombre}" actualizado.`);
            } else {
                const nuevo = await createPeriodo(formData);
                setMensaje(`✅ Ciclo #${nuevo.id} registrado correctamente.`);
                setFormData(initialFormData);
            }
            onSuccess();
        } catch (err) {
            setEsError(true);
            setMensaje(`❌ Error del servidor: ${err.message}`);
        }
    };

    return (
        <div className="periodo-form-container">
            <h3 className="form-amber-title">
                {esEdicion ? '✏️ Modificar Parámetros de Ciclo' : '✍️ Apertura de Nuevo Ciclo Académico'}
            </h3>
            
            {mensaje && (
                <div className={`notification-bar ${esError ? 'error' : 'success'}`}>
                    {mensaje}
                </div>
            )}

            <form className="periodo-form-grid" onSubmit={handleSubmit}>
                <div className="input-box full-width">
                    <label>Identificador del Período</label>
                    <input 
                        type="text" 
                        name="nombre" 
                        placeholder="Ej: Semestre Académico 2024-II"
                        value={formData.nombre} 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="input-box">
                    <label>Apertura (Inicio)</label>
                    <input 
                        type="date" 
                        name="fechaInicio" 
                        value={formData.fechaInicio} 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="input-box">
                    <label>Clausura (Fin)</label>
                    <input 
                        type="date" 
                        name="fechaFin" 
                        value={formData.fechaFin} 
                        onChange={handleChange} 
                        required 
                    />
                </div>

                <div className="input-box toggle-box">
                    <label className="switch">
                        <input 
                            type="checkbox" 
                            name="activo" 
                            checked={formData.activo} 
                            onChange={handleChange} 
                        />
                        <span className="slider-amber"></span>
                    </label>
                    <span className="status-label">
                        {formData.activo ? 'Ciclo Vigente' : 'Ciclo Cerrado'}
                    </span>
                </div>
                
                <div className="actions-area">
                    <button type="submit" className={`btn-periodo ${esEdicion ? 'btn-warn' : 'btn-primary'}`}>
                        {esEdicion ? 'Confirmar Cambios' : 'Aperturar Período'}
                    </button>
                    {esEdicion && (
                        <button type="button" className="btn-cancel-flat" onClick={onSuccess}>
                            Descartar
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

export default FormularioPeriodo;