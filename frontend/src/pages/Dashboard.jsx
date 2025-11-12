import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';
import robotSalud from '../assets/robot-salud.png';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';


const Dashboard = () => {
  const [periodo, setPeriodo] = useState('3meses');
  const [loading, setLoading] = useState(true);
  const [datosFinancieros, setDatosFinancieros] = useState({
    ingresos: 0,
    gastos: 0,
    balance: 0,
    desgloseIngresos: [],
    desgloseGastos: [],
    comparativoMensual: [],
    distribucionGastos: []
  });

  // colores para la torta/distribución
  const coloresGastos = ['#FF6B9D', '#4ECDC4', '#95E1D3', '#FFD93D', '#1A535C', '#639BFF'];

  useEffect(() => {
    cargarDatosFinancieros();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [periodo]);

  const cargarDatosFinancieros = async () => {
    setLoading(true);
    try {
      const usuario = JSON.parse(localStorage.getItem('usuario'));
const usuarioDocumento = usuario?.usuario_documento || usuario?.documento;

if (!usuarioDocumento) {
  console.error('⚠️ No se encontró documento de usuario en localStorage');
  setLoading(false);
  return;
}


      // Petición al backend (ajusta host si no es localhost)
      // AHORA ✅
const url = `http://localhost:3000/api/transacciones/dashboard/${encodeURIComponent(
  usuarioDocumento
)}?periodo=${encodeURIComponent(periodo)}`;


      const response = await fetch(url);
      const json = await response.json();

      if (!json.success) {
        console.error('❌ Error backend:', json.message || json);
        setLoading(false);
        return;
      }

      const resumen = json.data;

      // Mapear desglose (backend devuelve {categoria, monto})
      const desgloseIngresos = (resumen.desgloseIngresos || []).map((d) => ({
        nombre: d.categoria,
        monto: Number(d.monto),
        porcentaje: 0 // se calcula abajo
      }));

      const desgloseGastos = (resumen.desgloseGastos || []).map((d) => ({
        nombre: d.categoria,
        monto: Number(d.monto),
        porcentaje: 0
      }));

      const ingresos = Number(resumen.ingresos) || 0;
      const gastos = Number(resumen.gastos) || 0;
      const balance = Number(resumen.balance) || ingresos - gastos;

      // calcular porcentajes para barras y torta
      const withPorcentajesIngresos = desgloseIngresos.map((d) => ({
        ...d,
        porcentaje: ingresos > 0 ? parseFloat(((d.monto / ingresos) * 100).toFixed(1)) : 0
      }));

      const withPorcentajesGastos = desgloseGastos.map((d) => ({
        ...d,
        porcentaje: gastos > 0 ? parseFloat(((d.monto / gastos) * 100).toFixed(1)) : 0
      }));

      // comparativo mensual: backend devuelve rows con {mes, ingresos, gastos}
      const comparativoMensual = (resumen.graficaBarras || []).map((r) => ({
        mes: String(r.mes).trim(), // ej "Jan"
        ingresos: Number(r.ingresos) || 0,
        gastos: Number(r.gastos) || 0
      }));

      // distribucionGastos para UI (graficaTorta)
      const distribucionGastos = (resumen.graficaTorta || []).map((d, i) => ({
        categoria: d.categoria,
        valor: Number(d.monto),
        color: coloresGastos[i % coloresGastos.length],
        porcentaje: gastos > 0 ? parseFloat(((Number(d.monto) / gastos) * 100).toFixed(1)) : 0
      }));

      setDatosFinancieros({
        ingresos,
        gastos,
        balance,
        desgloseIngresos: withPorcentajesIngresos,
        desgloseGastos: withPorcentajesGastos,
        comparativoMensual,
        distribucionGastos
      });
    } catch (error) {
      console.error('❌ Error cargando datos financieros:', error);
    } finally {
      setLoading(false);
    }
  };

  // calcular "salud financiera" - heurística simple
  const calcularScoreSalud = () => {
    const { ingresos, gastos } = datosFinancieros;
    // si no hay ingresos:
    if (ingresos === 0) {
      if (gastos === 0) return 80; // sin actividad, score decente
      return 30; // gastos sin ingresos -> bajo
    }
    // balance proporción
    const balance = datosFinancieros.balance;
    // mapear ratio balance/ingresos a 0-100 con base 50 centrado
    const ratio = balance / ingresos; // puede ser negativo
    let score = Math.round(ratio * 100 + 50); // balance=0 => 50
    score = Math.max(0, Math.min(100, score));
    return score;
  };

  const score = calcularScoreSalud();

  const formatearMoneda = (valor) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(valor);
  };

  const formatearValorCorto = (valor) => {
    return `$${(valor / 1000000).toFixed(1)}M`;
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <p style={{ color: 'white' }}>Cargando datos...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* HEADER */}
<header className="dashboard-header">
  {(() => {
    const usuario = JSON.parse(localStorage.getItem('usuario'));
    const nombreCompleto = usuario ? `${usuario.nombre?.trim() || ''} ${usuario.apellido?.trim() || ''}`.trim() : 'Usuario';
    return (
      <>
        <h1>Hola, {nombreCompleto || 'Usuario'}</h1>
        <p>Este es el resumen general de tus finanzas</p>
      </>
    );
  })()}

  <div className="periodo-selector">
    <select
      value={periodo}
      onChange={(e) => setPeriodo(e.target.value)}
      className="periodo-dropdown"
    >
      <option value="1mes">Último mes</option>
      <option value="3meses">Últimos 3 meses</option>
      <option value="6meses">Últimos 6 meses</option>
      <option value="1año">Último año</option>
    </select>
  </div>
</header>


      {/* TARJETAS DE RESUMEN */}
      <div className="resumen-cards">
        <div className="resumen-card card-positivo">
          <div className="card-header">
            <span className="card-titulo">Ingresos</span>
          </div>
          <div className="card-monto">{formatearMoneda(datosFinancieros.ingresos)}</div>
        </div>

        <div className="resumen-card card-negativo">
          <div className="card-header">
            <span className="card-titulo">Gastos</span>
          </div>
          <div className="card-monto">{formatearMoneda(datosFinancieros.gastos)}</div>
        </div>

        <div className="resumen-card card-neutral">
          <div className="card-header">
            <span className="card-titulo">Balance</span>
          </div>
          <div className="card-monto">{formatearMoneda(datosFinancieros.balance)}</div>
        </div>
      </div>

      {/* DESGLOSES */}
      <div className="desgloses-container">
        {/* Desglose de Ingresos */}
        <div className="desglose-section">
          <h3>Desglose de ingresos</h3>
          <div className="desglose-lista">
            {datosFinancieros.desgloseIngresos.length === 0 && (
              <p style={{ color: '#8b92a7' }}>No hay ingresos registrados</p>
            )}
            {datosFinancieros.desgloseIngresos.map((item, index) => (
              <div key={index} className="desglose-item">
                <div className="desglose-info">
                  <span className="desglose-nombre">{item.nombre}</span>
                  <span className="desglose-monto">{formatearMoneda(item.monto)}</span>
                </div>
                <div className="desglose-barra-container">
                  <div
                    className="desglose-barra"
                    style={{
                      width: `${item.porcentaje}%`,
                      background: '#4ECDC4'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desglose de Gastos */}
        <div className="desglose-section">
          <h3>Desglose de gastos</h3>
          <div className="desglose-lista">
            {datosFinancieros.desgloseGastos.length === 0 && (
              <p style={{ color: '#8b92a7' }}>No hay gastos registrados</p>
            )}
            {datosFinancieros.desgloseGastos.map((item, index) => (
              <div key={index} className="desglose-item">
                <div className="desglose-info">
                  <span className="desglose-nombre">{item.nombre}</span>
                  <span className="desglose-monto">{formatearMoneda(item.monto)}</span>
                </div>
                <div className="desglose-barra-container">
                  <div
                    className="desglose-barra"
                    style={{
                      width: `${item.porcentaje}%`,
                      background: '#FF6B9D'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GRÁFICOS */}
      <div className="graficos-container">
        {/* Gráfico Comparativo */}
        <div className="grafico-comparativo">
          <h3>Ingresos vs Gastos</h3>

          <div className="grafico-leyenda">
            <div className="leyenda-item">
              
            </div>
           
          </div>

          <div className="grafico-barras">
  {datosFinancieros.comparativoMensual.length === 0 ? (
    <p style={{ color: '#8b92a7' }}>No hay datos mensuales para mostrar</p>
  ) : (
    <ResponsiveContainer width="100%" height={300}>
  <BarChart
    data={datosFinancieros.comparativoMensual}
    barCategoryGap="30%"  // 🔹 separa las barras entre grupos
    barGap={6}             // 🔹 separación entre las dos barras del mismo mes
  >
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="mes" />
    <YAxis />
    <Tooltip formatter={(v) => formatearMoneda(v)} />
    <Legend />
    <Bar dataKey="ingresos" fill="#4ECDC4" name="Ingresos" barSize={45} radius={[6, 6, 0, 0]} />
    <Bar dataKey="gastos" fill="#FF6B9D" name="Gastos" barSize={45} radius={[6, 6, 0, 0]} />
  </BarChart>
</ResponsiveContainer>

  )}
</div>
        </div>

        {/* Gráfico de Distribución (Dona simplificada) */}
        <div className="grafico-distribucion">
          <h3>Distribución de gastos</h3>

          <div className="dona-container">
            <div className="dona-centro">
              <div className="dona-total-label">Total</div>
              <div className="dona-total-valor">{formatearMoneda(datosFinancieros.gastos)}</div>
            </div>
            <div className="dona-anillos">
              {datosFinancieros.distribucionGastos.map((item, index) => (
                <div
                  key={index}
                  className="dona-anillo"
                  style={{
                    background: `conic-gradient(${item.color} 0deg ${item.porcentaje * 3.6}deg, transparent ${item.porcentaje * 3.6}deg 360deg)`,
                    transform: `rotate(${datosFinancieros.distribucionGastos
                      .slice(0, index)
                      .reduce((acc, curr) => acc + curr.porcentaje * 3.6, 0)}deg)`
                  }}
                />
              ))}
            </div>
          </div>

          <div className="distribucion-leyenda">
            {datosFinancieros.distribucionGastos.map((item, index) => (
              <div key={index} className="leyenda-distribucion-item">
                <div className="leyenda-info">
                  <div className="leyenda-indicador" style={{ background: item.color }}></div>
                  <span className="leyenda-categoria">{item.categoria}</span>
                </div>
                <span className="leyenda-porcentaje">{item.porcentaje}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SALUD FINANCIERA */}
      <div className="salud-financiera-container">
        <div className="salud-header">
          <h3>Tu salud financiera es: {score >= 75 ? 'Óptima' : score >= 50 ? 'Buena' : score >= 30 ? 'Regular' : 'Mejorable'}</h3>
        </div>

        <div className="salud-contenido">
          <div className="salud-score-container">
            <div className="score-circulo">
              <svg viewBox="0 0 120 120" className="score-svg">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.1)"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#4ECDC4"
                  strokeWidth="8"
                  strokeLinecap="round"
                  // strokeDasharray: aproximación del porcentaje sobre 360 (circunferencia)
                  strokeDasharray={`${(score / 100) * 328} 328`}
                  transform="rotate(-90 60 60)"
                  className="score-progreso"
                />
              </svg>
              <div className="score-valor">
                <span className="score-numero">{score}</span>
                <span className="score-total">/100</span>
              </div>
            </div>

           <div className="salud-mascota">
  <img 
  src={robotSalud} 
  alt="Salud financiera" 
  className="salud-imagen" 
/>

</div>

          </div>

          <div className="salud-mensaje">
            <p>
              {score >= 75
                ? '¡Excelente! Mantén tus buenos hábitos financieros.'
                : score >= 50
                ? 'Vas bien, intenta ahorrar un poco más cada mes.'
                : score >= 30
                ? 'Cuidado — revisa tus gastos y prioriza ahorros.'
                : 'Es momento de ajustar ingresos/gastos. Empieza por un presupuesto.'}
            </p>
          </div>
        </div>

        <div className="salud-barra-container">
          <div className="salud-barra-fondo">
            <div
              className="salud-barra-progreso"
              style={{
                width: `${score}%`,
                background: 'linear-gradient(90deg, #FF6B6B 0%, #FFD93D 50%, #4ECDC4 100%)'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
