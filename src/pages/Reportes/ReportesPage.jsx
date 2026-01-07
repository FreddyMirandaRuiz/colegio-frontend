import React, { useState } from "react";
import ReportePromedios from "../../components/Reportes/ReportePromedios";
import ReporteDesaprobados from "../../components/Reportes/ReporteDesaprobados";
import "./ReportesPage.css";

function ReportesPage() {
    // Estado para controlar qué reporte se visualiza
    const [activeTab, setActiveTab] = useState('promedios');

    return (
        <div className="reportes-page-container">
            <header className="reportes-hero">
                <div className="reportes-title-section">
                    <h1>Centro de Analítica Académica</h1>
                    <p>Monitorea el progreso de tus estudiantes y detecta casos de riesgo en tiempo real.</p>
                </div>
                
                {/* Switcher de Pestañas */}
                <div className="reportes-tabs">
                    <button 
                        className={`tab-btn ${activeTab === 'promedios' ? 'active cian' : ''}`}
                        onClick={() => setActiveTab('promedios')}
                    >
                        <span className="tab-icon">📈</span> Promedios Generales
                    </button>
                    <button 
                        className={`tab-btn ${activeTab === 'desaprobados' ? 'active rojo' : ''}`}
                        onClick={() => setActiveTab('desaprobados')}
                    >
                        <span className="tab-icon">⚠️</span> Alerta de Desaprobados
                    </button>
                </div>
            </header>

            <main className="reportes-content">
                {activeTab === 'promedios' ? (
                    <div className="fade-in">
                        <ReportePromedios />
                    </div>
                ) : (
                    <div className="fade-in">
                        <ReporteDesaprobados />
                    </div>
                )}
            </main>

            <footer className="reportes-footer">
                <div className="footer-line"></div>
                <p>© 2026 Sistema de Gestión Escolar | Módulo de Inteligencia de Datos</p>
            </footer>
        </div>
    );
}

export default ReportesPage;