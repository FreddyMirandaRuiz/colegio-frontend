import React, { useState } from "react";
import FormularioMatricula from "../../components/Matriculas/FormularioMatricula/FormularioMatricula";
import ListaMatriculas from "../../components/Matriculas/ListaMatriculas/ListaMatriculas";
import "./MatriculasPage.css";

function MatriculasPage() {
    // Clave para forzar la recarga de la lista
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    // Almacena el objeto de la matrícula que se está editando
    const [matriculaAEditar, setMatriculaAEditar] = useState(null); 

    // Se llama después de una creación, edición o eliminación exitosa
    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setMatriculaAEditar(null); 
    };

    const handleEdit = (matricula) => {
        setMatriculaAEditar(matricula); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="matriculas-page-container">
            <header className="matriculas-header">
                <div className="header-icon-box">🎓</div>
                <h1>Gestión Académica de Matrículas</h1>
                <p>Registro oficial de estudiantes por asignatura y periodo</p>
                <div className="gold-accent-bar"></div>
            </header>
            
            <main className="matriculas-content-grid">
                <section className="form-wrapper-card">
                    <FormularioMatricula 
                        matriculaAEditar={matriculaAEditar} 
                        onSuccess={handleSuccess} 
                    />
                </section>

                <div className="visual-divider">
                    <span>Registros de Inscripción</span>
                </div>
                
                <section className="list-wrapper-card">
                    <ListaMatriculas 
                        recargarKey={recargarListaKey} 
                        onEdit={handleEdit}      
                    /> 
                </section>
            </main>
        </div>
    );
}

export default MatriculasPage;