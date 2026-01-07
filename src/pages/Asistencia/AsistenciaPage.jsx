import React from "react";
import TomarAsistencia from "../../components/Asistencia/TomarAsistencia/TomarAsistencia";
import "./AsistenciaPage.css";

function AsistenciaPage() {
    return (
        <div className="asistencia-page-wrapper">
            <header className="asistencia-hero-header">
                <div className="asistencia-title-group">
                    <span className="live-indicator">● EN VIVO</span>
                    <h1>Registro de Asistencia</h1>
                    <p>Control diario de presencia estudiantil por sección y curso</p>
                </div>
                <div className="cyan-glow-divider"></div>
            </header>

            <main className="asistencia-container-main">
                {/* Este componente cargará la selección de curso y la lista de alumnos */}
                <TomarAsistencia /> 
            </main>

            <footer className="asistencia-disclaimer">
                <p>Recuerde: La asistencia confirmada se sincroniza automáticamente con el registro académico central.</p>
            </footer>
        </div>
    );
}

export default AsistenciaPage;