import { useState } from 'react';
import '../styles/MetasAhorro.css';

const MetasAhorro = () => {
  const [metas, setMetas] = useState([
    {
      id: 1,
      titulo: 'Moto Nueva',
      imagen: '🏍️',
      diasRestantes: 34,
      ahorrado: 9.50,
      objetivo: 15.00,
      progreso: 63,
      activa: true
    },
    {
      id: 2,
      titulo: 'Vacaciones',
      imagen: '✈️',
      diasRestantes: 120,
      ahorrado: 2.30,
      objetivo: 10.00,
      progreso: 23,
      activa: true
    }
  ]);

  const [tabActiva, setTabActiva] = useState('activas');
  const [nuevaMeta, setNuevaMeta] = useState({
    titulo: '',
    ahorrado: '',
    objetivo: ''
  });
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [metaEditando, setMetaEditando] = useState(null);

  // Calcular totales
  const metasActivas = metas.filter(m => m.activa);
  const totalAhorrado = metasActivas.reduce((sum, m) => sum + m.ahorrado, 0);
  const totalObjetivo = metasActivas.reduce((sum, m) => sum + m.objetivo, 0);
  const progresoGeneral = totalObjetivo > 0 ? Math.round((totalAhorrado / totalObjetivo) * 100) : 0;

  const handleAgregarMeta = () => {
    if (!nuevaMeta.titulo || !nuevaMeta.objetivo) {
      alert('Por favor completa el título y el objetivo');
      return;
    }

    const meta = {
      id: Date.now(),
      titulo: nuevaMeta.titulo,
      imagen: '🎯',
      diasRestantes: 0,
      ahorrado: parseFloat(nuevaMeta.ahorrado) || 0,
      objetivo: parseFloat(nuevaMeta.objetivo),
      progreso: Math.round(((parseFloat(nuevaMeta.ahorrado) || 0) / parseFloat(nuevaMeta.objetivo)) * 100),
      activa: true
    };

    setMetas([...metas, meta]);
    setNuevaMeta({ titulo: '', ahorrado: '', objetivo: '' });
    setMostrarFormulario(false);
  };

  const handleEditarMeta = (id) => {
    const meta = metas.find(m => m.id === id);
    setMetaEditando(meta);
    setNuevaMeta({
      titulo: meta.titulo,
      ahorrado: meta.ahorrado.toString(),
      objetivo: meta.objetivo.toString()
    });
  };

  const handleGuardarEdicion = () => {
    if (!nuevaMeta.titulo || !nuevaMeta.objetivo) {
      alert('Por favor completa el título y el objetivo');
      return;
    }

    const metasActualizadas = metas.map(m => {
      if (m.id === metaEditando.id) {
        return {
          ...m,
          titulo: nuevaMeta.titulo,
          ahorrado: parseFloat(nuevaMeta.ahorrado) || 0,
          objetivo: parseFloat(nuevaMeta.objetivo),
          progreso: Math.round(((parseFloat(nuevaMeta.ahorrado) || 0) / parseFloat(nuevaMeta.objetivo)) * 100)
        };
      }
      return m;
    });

    setMetas(metasActualizadas);
    setMetaEditando(null);
    setNuevaMeta({ titulo: '', ahorrado: '', objetivo: '' });
  };

  const handleEliminarMeta = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta meta?')) {
      setMetas(metas.filter(m => m.id !== id));
    }
  };

  const metasFiltradas = tabActiva === 'activas' 
    ? metas.filter(m => m.activa) 
    : metas.filter(m => !m.activa);

  return (
    <div className="metas-ahorro-container">
      <div className="metas-header">
        <h1 className="metas-title">Metas de Ahorro</h1>
        <p className="metas-subtitle">Define tus objetivos y alcanza tus sueños</p>
      </div>

      {/* Cards de resumen */}
      <div className="metas-stats">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
            <span className="material-icons">track_changes</span>
          </div>
          <div className="stat-info">
            <p className="stat-label">Metas Activas</p>
            <p className="stat-value">{metasActivas.length}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #0088e1, #00c4ff)' }}>
            <span className="material-icons">attach_money</span>
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Ahorrado</p>
            <p className="stat-value">${totalAhorrado.toFixed(2)}M</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'linear-gradient(135deg, #a855f7, #9333ea)' }}>
            <span className="material-icons">trending_up</span>
          </div>
          <div className="stat-info">
            <p className="stat-label">Progreso General</p>
            <p className="stat-value">{progresoGeneral}%</p>
          </div>
        </div>
      </div>

      {/* Barra de progreso total */}
      <div className="progreso-total-card">
        <div className="progreso-total-header">
          <span className="progreso-total-title">Progreso Total</span>
          <span className="progreso-total-amount">${totalAhorrado.toFixed(2)}M/${totalObjetivo.toFixed(2)}M</span>
        </div>
        <div className="progreso-total-bar">
          <div 
            className="progreso-total-fill" 
            style={{ width: `${progresoGeneral}%` }}
          ></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="metas-tabs">
        <button 
          className={`tab-btn ${tabActiva === 'activas' ? 'active' : ''}`}
          onClick={() => setTabActiva('activas')}
        >
          Activas
        </button>
        <button 
          className={`tab-btn ${tabActiva === 'completadas' ? 'active' : ''}`}
          onClick={() => setTabActiva('completadas')}
        >
          Completadas
        </button>
        <button 
          className="btn-nueva-meta"
          onClick={() => setMostrarFormulario(true)}
        >
          + Nueva Meta de Ahorro
        </button>
      </div>

{/* Lista de metas */}
<div className="metas-lista">
  {metasFiltradas.map((meta) => (
    <div key={meta.id} className="meta-card">
      <div className="meta-card-header">
        <div className="meta-imagen">{meta.imagen}</div>
        <div className="meta-info">
          <h3 className="meta-titulo">{meta.titulo}</h3>
          <p className="meta-dias">
            <span className="material-icons">schedule</span>
            {meta.diasRestantes} días restantes
          </p>
        </div>
      </div>

      <div className="meta-progreso-section">
        <div className="meta-progreso-label">
          <span>Progreso</span>
          <span className="meta-porcentaje">{meta.progreso}%</span>
        </div>
        <div className="meta-progreso-bar">
          <div 
            className="meta-progreso-fill" 
            style={{ width: `${meta.progreso}%` }}
          ></div>
        </div>
      </div>

      <div className="meta-montos">
        <div className="meta-monto-item">
          <span className="meta-monto-label">Ahorrado</span>
          <span className="meta-monto-valor">${meta.ahorrado.toFixed(2)}M</span>
        </div>
        <div className="meta-monto-item">
          <span className="meta-monto-label">Objetivo</span>
          <span className="meta-monto-valor">${meta.objetivo.toFixed(2)}M</span>
        </div>
      </div>

      <div className="meta-faltante">
        Faltan: ${(meta.objetivo - meta.ahorrado).toFixed(2)}M
      </div>

      <button 
        className="btn-editar-meta"
        onClick={() => handleEditarMeta(meta.id)}
      >
        Editar Meta de Ahorro
      </button>
    </div>
  ))}

{/* Formulario de nueva meta */}
{mostrarFormulario && (
  <div className="meta-card meta-form-card">
    <div className="meta-card-header">
      <div className="meta-imagen">
        <span className="material-icons">flag_circle</span>
      </div>
      <div className="meta-info">
        <h3 className="meta-titulo">Nueva Meta</h3>
        <p className="meta-dias">
          <span className="material-icons">schedule</span>
          0 días restantes
        </p>
      </div>
    </div>

    <div className="meta-form">
      <input
        type="text"
        placeholder="Título"
        value={nuevaMeta.titulo}
        onChange={(e) => setNuevaMeta({ ...nuevaMeta, titulo: e.target.value })}
        className="meta-input"
      />

      <div className="meta-progreso-label">
        <span>Progreso</span>
        <span className="meta-porcentaje">0%</span>
      </div>
      <div className="meta-progreso-bar">
        <div className="meta-progreso-fill" style={{ width: '0%' }}></div>
      </div>

      <div className="meta-montos">
        <div className="meta-monto-item">
          <span className="meta-monto-label">Ahorrado</span>
          <input
            type="number"
            placeholder="$"
            value={nuevaMeta.ahorrado}
            onChange={(e) => setNuevaMeta({ ...nuevaMeta, ahorrado: e.target.value })}
            className="meta-input-small"
          />
        </div>
        <div className="meta-monto-item">
          <span className="meta-monto-label">Objetivo</span>
          <input
            type="number"
            placeholder="$"
            value={nuevaMeta.objetivo}
            onChange={(e) => setNuevaMeta({ ...nuevaMeta, objetivo: e.target.value })}
            className="meta-input-small"
          />
        </div>
      </div>

      <div className="meta-form-actions">
        <button 
          className="btn-agregar-meta"
          onClick={handleAgregarMeta}
        >
          + Agregar Ahorro
        </button>
        <button 
          className="btn-editar-icon"
          onClick={() => setMostrarFormulario(false)}
        >
          <span className="material-icons">edit</span>
        </button>
        <button 
          className="btn-eliminar-icon"
          onClick={() => setMostrarFormulario(false)}
        >
          <span className="material-icons">delete</span>
        </button>
      </div>
    </div>
  </div>
)}


  {/* Modal de edición */}
  {metaEditando && (
    <div className="modal-overlay" onClick={() => setMetaEditando(null)}>
      <div className="modal-edicion" onClick={(e) => e.stopPropagation()}>
        <h2>Editar Meta de Ahorro</h2>
        <input
          type="text"
          placeholder="Título"
          value={nuevaMeta.titulo}
          onChange={(e) => setNuevaMeta({ ...nuevaMeta, titulo: e.target.value })}
          className="meta-input"
        />
        <input
          type="number"
          placeholder="Ahorrado"
          value={nuevaMeta.ahorrado}
          onChange={(e) => setNuevaMeta({ ...nuevaMeta, ahorrado: e.target.value })}
          className="meta-input"
        />
        <input
          type="number"
          placeholder="Objetivo"
          value={nuevaMeta.objetivo}
          onChange={(e) => setNuevaMeta({ ...nuevaMeta, objetivo: e.target.value })}
          className="meta-input"
        />
        <div className="modal-actions">
          <button className="btn-cancelar" onClick={() => setMetaEditando(null)}>
            Cancelar
          </button>
          <button className="btn-guardar" onClick={handleGuardarEdicion}>
            Guardar
          </button>
          <button 
            className="btn-eliminar" 
            onClick={() => {
              handleEliminarMeta(metaEditando.id);
              setMetaEditando(null);
            }}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )}
</div>
    </div>
  );
};

export default MetasAhorro;