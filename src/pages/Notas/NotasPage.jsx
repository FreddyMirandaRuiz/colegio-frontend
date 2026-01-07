import React from "react";
import GestionNotas from "../../components/Notas/GestionNotas/GestionNotas";
import "./NotasPage.css";

function NotasPage() {
    return (
        <div className="notas-page-container fade-in">
            <header className="notas-header-section">
                <div className="header-flex">
                    <div className="header-icon-circle">
                        <span className="icon-main">📝</span>
                        <div className="icon-pulse"></div>
                    </div>
                    <div className="header-content">
                        <h1>Registro de Calificaciones</h1>
                        <p>Gestión de evaluaciones, promedios y rendimiento académico por sección</p>
                    </div>
                </div>
                <div className="emerald-line-accent"></div>
            </header>

            <main className="notas-main-layout">
                {/* GestionNotas debe manejar:
                   1. Filtro (Curso/Sección/Periodo)
                   2. Tabla Dinámica de Notas
                   3. Botón de Guardado Masivo
                */}
                <GestionNotas /> 
            </main>

            <footer className="notas-footer-info">
                <div className="footer-tag">Sistema Evaluativo v2.0</div>
                <p>⚠️ Recuerde que el cierre de actas es definitivo al finalizar el periodo académico.</p>
            </footer>
        </div>
    );
}

export default NotasPage;