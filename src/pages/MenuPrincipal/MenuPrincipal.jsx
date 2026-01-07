import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../services/authService';
import './MenuPrincipal.css';

const MenuPrincipal = () => {
  const navigate = useNavigate();

  // Agrupamos los módulos por categorías para mejorar la experiencia de usuario (UX)
  const categorias = [
    {
      titulo: "Gestión Académica",
      modulos: [
        { nombre: 'Notas', ruta: '/notas', icon: '📝', color: '#36b9cc' },
        { nombre: 'Asistencia', ruta: '/asistencia', icon: '✅', color: '#1cc88a' },
        { nombre: 'Matrículas', ruta: '/matriculas', icon: '🎓', color: '#f6c23e' },
        { nombre: 'Boletas', ruta: '/boleta', icon: '🧾', color: '#4e73df' },
        { nombre: 'Horarios', ruta: '/horarios', icon: '📅', color: '#e74a3b' },
      ]
    },
    {
      titulo: "Reportes y Análisis",
      modulos: [
        { nombre: 'Análisis General', ruta: '/reportes', icon: '📊', color: '#4e73df' },
        { nombre: 'Asignaciones', ruta: '/asignaciones', icon: '📎', color: '#e74a3b' },
      ]
    },
    {
      titulo: "Configuración Base",
      modulos: [
        { nombre: 'Alumnos', ruta: '/alumnos', icon: '👨‍🎓', color: '#4e73df' },
        { nombre: 'Docentes', ruta: '/docentes', icon: '👨‍🏫', color: '#1cc88a' },
        { nombre: 'Cursos', ruta: '/cursos', icon: '📚', color: '#36b9cc' },
        { nombre: 'Secciones', ruta: '/secciones', icon: '🏫', color: '#5a5c69' },
        { nombre: 'Periodos', ruta: '/periodos', icon: '⏳', color: '#f6c23e' },
      ]
    }
  ];

  const handleSalir = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="menu-page">
      <header className="menu-header">
        <div className="header-content">
          <div className="brand">
            <span className="brand-icon">🏫</span>
            <h1>Sistema Académico <span className="version">v2.0</span></h1>
          </div>
          <button className="btn-salir" onClick={handleSalir}>
            <span className="btn-icon">🚪</span> Salir
          </button>
        </div>
      </header>

      <main className="menu-container">
        {categorias.map((cat, idx) => (
          <section key={idx} className="menu-section">
            <h2 className="section-title">{cat.titulo}</h2>
            <div className="menu-grid">
              {cat.modulos.map((item, index) => (
                <div 
                  key={index} 
                  className="menu-card" 
                  onClick={() => navigate(item.ruta)}
                  style={{ borderLeft: `5px solid ${item.color}` }}
                >
                  <div className="card-main">
                    <div className="card-icon" style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                      {item.icon}
                    </div>
                    <div className="card-info">
                      <h3>{item.nombre}</h3>
                      <span className="card-link">Ingresar ➜</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
};

export default MenuPrincipal;