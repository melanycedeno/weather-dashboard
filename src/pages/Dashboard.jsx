import React, { useState, useEffect } from 'react';
import { getSensorData } from '../api/supabase';
import WeatherCards from '../components/WeatherCards';

const Dashboard = () => {
  const [historico, setHistorico] = useState([]);
  const [actual, setActual] = useState({ temp: '--', presion: '--', humedad: '--' });
  const [cargando, setCargando] = useState(true);
  const [errorUI, setErrorUI] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const datos = await getSensorData();
        
        if (!datos || !Array.isArray(datos) || datos.length === 0) {
          setHistorico([]);
          setCargando(false);
          return;
        }

        const masReciente = datos[0];
        setActual({
          temp: masReciente.temp ?? masReciente.valor ?? '--',
          presion: masReciente.presion ?? masReciente.valor ?? '--',
          humedad: masReciente.humedad ?? masReciente.valor ?? '--'
        });

        const listaFormateada = datos.map((item) => {
          const fechaObj = new Date(item.created_at || item.timestamp);
          const fechaTexto = !isNaN(fechaObj.getTime())
            ? fechaObj.toLocaleString([], {
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })
            : '--';

          return {
            id: item.id,
            fecha: fechaTexto,
            temp: item.temp ?? '--',
            presion: item.presion ?? '--',
            humedad: item.humedad ?? '--',
            id_sensor: item.id_sensor
          };
        });

        setHistorico(listaFormateada);
        setErrorUI(null);

      } catch (err) {
        console.error("Error crítico en el Dashboard:", err);
        setErrorUI("Ocurrió un error al procesar los datos.");
      } finally {
        setCargando(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (errorUI) {
    return (
      <div style={{ display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', height:'100vh', backgroundColor: '#061424', color:'#8679AC', fontWeight:'bold', textAlign:'center', padding:'20px' }}>
        <h2>❌ Error Crítico</h2>
        <p>{errorUI}</p>
      </div>
    );
  }

  return (
    <div style={{ 
      backgroundColor: '#061424', 
      minHeight: '100vh', 
      padding: '40px 20px', 
      boxSizing: 'border-box',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" 
    }}>
      <div style={{ maxWidth: '850px', margin: '0 auto' }}>
        
        {/* Cabecera */}
        <header style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{ color: '#FFFFFF', fontSize: '34px', fontWeight: '800', margin: '0 0 8px 0', letterSpacing: '-0.5px' }}>
            Estación Meteorológica
          </h1>
        </header>

        {/* Tarjetas */}
        <WeatherCards data={actual} />

        {/* Tabla Historial */}
        <section style={{ 
          marginTop: '40px', 
          backgroundColor: '#132248', 
          padding: '24px', 
          borderRadius: '16px', 
          border: '1px solid #2F439C',
          boxShadow: '0 8px 24px rgba(6, 20, 36, 0.4)'
        }}>
          <h2 style={{ color: '#8679AC', fontSize: '18px', fontWeight: '700', textAlign: 'center', marginBottom: '24px' }}>
            Historial de Lecturas ({historico.length})
          </h2>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #2F439C' }}>
                  <th style={{ padding: '12px', color: '#8679AC', fontWeight: '700', fontSize: '13px', textAlign: 'left', textTransform: 'uppercase' }}>Fecha y Hora</th>
                  <th style={{ padding: '12px', color: '#8679AC', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase' }}>Temp (°C)</th>
                  <th style={{ padding: '12px', color: '#8679AC', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase' }}>Presión (hPa)</th>
                  <th style={{ padding: '12px', color: '#8679AC', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase' }}>Humedad (%)</th>
                  <th style={{ padding: '12px', color: '#8679AC', fontWeight: '700', fontSize: '13px', textTransform: 'uppercase' }}>Sensor</th>
                </tr>
              </thead>
              <tbody>
                {historico.length > 0 ? (
                  historico.map((fila, idx) => (
                    <tr key={fila.id || idx} style={{ borderBottom: '1px solid #2F439C' }}>
                      <td style={{ padding: '12px', color: '#8679AC', fontSize: '13px', fontWeight: '500', textAlign: 'left' }}>
                        {fila.fecha}
                      </td>
                      <td style={{ padding: '12px', color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>
                        {fila.temp}
                      </td>
                      <td style={{ padding: '12px', color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>
                        {fila.presion}
                      </td>
                      <td style={{ padding: '12px', color: '#FFFFFF', fontSize: '14px', fontWeight: '600' }}>
                        {fila.humedad}
                      </td>
                      <td style={{ padding: '12px', color: '#8679AC', fontSize: '13px', fontWeight: '500' }}>
                        #{fila.id_sensor ?? '1'}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ padding: '30px', color: '#8679AC', fontStyle: 'italic' }}>
                      {cargando ? 'Conectando con Supabase...' : 'No hay datos disponibles.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Dashboard;