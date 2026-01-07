import React, { useState } from "react";
import FormularioHorario from "../../components/Horarios/FormularioHorario/FormularioHorario";
import ListaHorarios from "../../components/Horarios/ListaHorarios/ListaHorarios";
import "./HorariosPage.css";

function HorariosPage() {
    // Clave para forzar la recarga de la lista
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    // Almacena el objeto del horario que se está editando
    const [horarioAEditar, setHorarioAEditar] = useState(null); 

    // Se llama después de una creación o edición exitosa
    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setHorarioAEditar(null); 
    };

    // Función que se llama desde ListaHorarios cuando el usuario hace clic en "Editar".
    const handleEdit = (horario) => {
        setHorarioAEditar(horario); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="horarios-page-container">
            <header className="horarios-header">
                <div className="header-icon-circle">📅</div>
                <h1>Planificación de Horarios</h1>
                <p>Organización de bloques horarios, aulas y asignaciones</p>
                <div className="blue-accent-line"></div>
            </header>
            
            <main className="horarios-main-content">
                <section className="form-card-container">
                    <FormularioHorario 
                        horarioAEditar={horarioAEditar} 
                        onSuccess={handleSuccess} 
                    />
                </section>

                <div className="schedule-divider">
                    <span className="divider-text">Cronograma de Clases</span>
                </div>
                
                <section className="list-card-container">
                    <ListaHorarios 
                        recargarKey={recargarListaKey} 
                        onEdit={handleEdit}      
                    /> 
                </section>
            </main>
        </div>
    );
}

export default HorariosPage;