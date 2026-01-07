import React, { useState } from "react";
import FormularioSeccion from "../../components/Secciones/FormularioSeccion/FormularioSeccion";
import ListaSecciones from "../../components/Secciones/ListaSecciones/ListaSecciones";
import "./SeccionesPage.css";

function SeccionesPage() {
    // Clave para forzar la recarga de la lista
    const [recargarListaKey, setRecargarListaKey] = useState(0); 
    // Almacena el objeto de la sección que se está editando
    const [seccionAEditar, setSeccionAEditar] = useState(null); 

    // Se llama después de una creación o edición exitosa
    const handleSuccess = () => {
        setRecargarListaKey(prev => prev + 1); 
        setSeccionAEditar(null); 
    };

    // Función que se llama desde ListaSecciones cuando el usuario hace clic en "Editar".
    const handleEdit = (seccion) => {
        setSeccionAEditar(seccion); 
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="secciones-page-container">
            <header className="secciones-header">
                <div className="header-icon-badge">🏫</div>
                <h1>Gestión de Secciones y Aulas</h1>
                <p>Administración de grupos, turnos y aforos escolares</p>
                <div className="emerald-accent-bar"></div>
            </header>
            
            <main className="secciones-layout">
                <section className="seccion-form-section">
                    <FormularioSeccion 
                        seccionAEditar={seccionAEditar} 
                        onSuccess={handleSuccess} 
                    />
                </section>

                <div className="content-separator">
                    <span>Registros del Ciclo Académico</span>
                </div>
                
                <section className="seccion-list-section">
                    <ListaSecciones 
                        recargarKey={recargarListaKey} 
                        onEdit={handleEdit}      
                    /> 
                </section>
            </main>
        </div>
    );
}

export default SeccionesPage;