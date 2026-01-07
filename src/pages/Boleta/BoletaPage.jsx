import React from "react";
import BoletaNotas from "../../components/Boleta/BoletaNotas/BoletaNotas";
import "./BoletaPage.css";

function BoletaPage() {
    return (
        <div className="boleta-page-wrapper">
            <header className="boleta-hero">
                <div className="boleta-header-info">
                    <span className="doc-type-tag">DOCUMENTO OFICIAL</span>
                    <h1>Consulta de Boletas</h1>
                    <p>Visualización y exportación de rendimientos académicos por estudiante</p>
                </div>
                <div className="purple-gradient-line"></div>
            </header>

            <main className="boleta-main-content">
                {/* El componente BoletaNotas gestionará la búsqueda de alumnos y la matriz de promedios */}
                <BoletaNotas /> 
            </main>

            <footer className="boleta-legal-footer">
                <p>Este documento es para fines informativos. Las boletas oficiales requieren sello y firma de la dirección académica.</p>
            </footer>
        </div>
    );
}

export default BoletaPage;