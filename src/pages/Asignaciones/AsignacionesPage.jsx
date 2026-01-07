import React from "react";
import GestionAsignaciones from "../../components/Asignaciones/GestionAsignaciones/GestionAsignaciones";
import "./AsignacionesPage.css";

function AsignacionesPage() {
    return (
        <div className="asignaciones-page-container">
            <header className="asignaciones-header">
                <div className="header-icon-box">🔗</div>
                <div className="header-text">
                    <h1>Carga Académica</h1>
                    <p>Asignación de Docentes a Cursos y Secciones</p>
                </div>
                <div className="purple-accent-line"></div>
            </header>

            <main className="asignaciones-main-content">
                {/* GestionAsignaciones es el componente inteligente que 
                    contiene el formulario y la lista de asignaciones 
                */}
                <GestionAsignaciones /> 
            </main>
            
            <footer className="asignaciones-footer">
                <p>© 2026 Sistema de Gestión Escolar - Módulo de Recursos Humanos</p>
            </footer>
        </div>
    );
}

export default AsignacionesPage;