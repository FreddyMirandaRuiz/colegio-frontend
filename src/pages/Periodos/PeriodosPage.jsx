import React, { useState } from "react";
import FormularioPeriodo from "../../components/Periodos/FormularioPeriodo/FormularioPeriodo";
import ListaPeriodos from "../../components/Periodos/ListaPeriodos/ListaPeriodos";
import "./PeriodosPage.css";

function PeriodosPage() {
    // Clave para forzar la recarga de la lista
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    // Almacena el objeto del período que se está editando
    const [periodoAEditar, setPeriodoAEditar] = useState(null); 

    // Se llama después de una creación o edición exitosa
    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setPeriodoAEditar(null); 
    };

    // Función que se llama desde ListaPeriodos cuando el usuario hace clic en "Editar".
    const handleEdit = (periodo) => {
        setPeriodoAEditar(periodo); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="periodos-page-container">
            <header className="periodos-header">
                <div className="header-icon-main">⏳</div>
                <h1>Ciclos Académicos</h1>
                <p>Configuración de semestres, años lectivos y periodos de evaluación</p>
                <div className="amber-line-divider"></div>
            </header>
            
            <main className="periodos-content-grid">
                <section className="form-wrapper-periodos">
                    <FormularioPeriodo 
                        periodoAEditar={periodoAEditar} 
                        onSuccess={handleSuccess} 
                    />
                </section>

                <div className="section-label-periodos">
                    <span>Historial de Ciclos Registrados</span>
                </div>
                
                <section className="list-wrapper-periodos">
                    <ListaPeriodos 
                        recargarKey={recargarListaKey} 
                        onEdit={handleEdit}      
                    /> 
                </section>
            </main>
        </div>
    );
}

export default PeriodosPage;