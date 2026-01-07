import React, { useState } from "react";
import FormularioDocente from "../../components/Docentes/FormularioDocente/FormularioDocente";
import ListaDocentes from "../../components/Docentes/ListaDocentes/ListaDocentes";
import "./DocentesPage.css"; 

function DocentesPage() {
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    const [docenteAEditar, setDocenteAEditar] = useState(null); 

    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setDocenteAEditar(null); 
    };

    const handleEdit = (docente) => {
        setDocenteAEditar(docente); 
        // Scroll suave hacia arriba para editar
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="docentes-main-container">
            <header className="docentes-page-header">
                <h1>Sistema de Gestión de Docentes</h1>
                <div className="underline"></div>
                <p className="subtitle">Panel de administración de personal docente (CRUD)</p>
            </header>
            
            <section className="docentes-form-wrapper">
                <FormularioDocente 
                    docenteAEditar={docenteAEditar} 
                    onSuccess={handleSuccess} 
                />
            </section>

            <div className="custom-divider"></div>
            
            <section className="docentes-list-wrapper">
                <ListaDocentes 
                    recargarKey={recargarListaKey} 
                    onEdit={handleEdit}      
                /> 
            </section>
        </div>
    );
}

export default DocentesPage;