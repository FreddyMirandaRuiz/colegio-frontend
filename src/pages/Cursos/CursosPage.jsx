import React, { useState } from "react";
import FormularioCurso from "../../components/Cursos/FormularioCurso/FormularioCurso";
import ListaCursos from "../../components/Cursos/ListaCursos/ListaCursos";
import "./CursosPage.css";

function CursosPage() {
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    const [cursoAEditar, setCursoAEditar] = useState(null); 

    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setCursoAEditar(null); 
    };

    const handleEdit = (curso) => {
        setCursoAEditar(curso); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="cursos-page-main">
            <header className="cursos-header-section">
                <div className="header-icon">📚</div>
                <h1>Gestión de Currícula Escolar</h1>
                <p>Configuración de asignaturas, créditos y áreas académicas</p>
                <div className="header-accent"></div>
            </header>
            
            <main className="cursos-content">
                <section className="cursos-form-container">
                    <FormularioCurso 
                        cursoAEditar={cursoAEditar} 
                        onSuccess={handleSuccess} 
                    />
                </section>

                <div className="section-separator">
                    <span>Listado General de Materias</span>
                </div>
                
                <section className="cursos-list-container">
                    <ListaCursos 
                        recargarKey={recargarListaKey} 
                        onEdit={handleEdit}      
                    /> 
                </section>
            </main>
        </div>
    );
}

export default CursosPage;