import React, { useState } from "react";
import FormularioAlumno from "../../components/Alumnos/FormularioAlumno/FormularioAlumno";
import ListaAlumnos from "../../components/Alumnos/ListaAlumnos/ListaAlumnos";
import "./AlumnosPage.css"; 

function AlumnosPage() {
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    const [alumnoAEditar, setAlumnoAEditar] = useState(null); 

    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setAlumnoAEditar(null); 
    };

    const handleEdit = (alumno) => {
        setAlumnoAEditar(alumno);
        window.scrollTo({ top: 0, behavior: 'smooth' }); // Mejora: scroll suave
    };

    return (
        <div className="alumnos-page-container">
            <header className="alumnos-header">
                <h1>Sistema de Gestión de Alumnos</h1>
                <p className="subtitle">Módulo de Administración Académica (CRUD)</p>
            </header>
            
            <section className="form-section">
                <FormularioAlumno 
                    alumnoAEditar={alumnoAEditar} 
                    onSuccess={handleSuccess} 
                />
            </section>

            <div className="divider"></div>
            
            <section className="list-section">
                <ListaAlumnos 
                    recargarKey={recargarListaKey} 
                    onEdit={handleEdit}      
                /> 
            </section>
        </div>
    );
}

export default AlumnosPage;