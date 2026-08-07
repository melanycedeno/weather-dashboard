import React from 'react';

const WeatherCards = ({ data }) => {
  if (!data) {
    return (
      <div style={{ textAlign: 'center', padding: '30px', color: '#8679AC', fontWeight: '600' }}>
        Cargando datos de sensores...
      </div>
    );
  }

  const cardsConfig = [
    { label: 'Temperatura', value: data.temp, unit: '°C', icon: '🌡️' },
    { label: 'Presión', value: data.presion, unit: 'hPa', icon: '⏲️' },
    { label: 'Humedad', value: data.humedad, unit: '%', icon: '💧' },
  ];

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
      gap: '24px', 
      margin: '32px 0' 
    }}>
      {cardsConfig.map((item, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: '#132248',
            borderRadius: '16px',
            padding: '24px 20px',
            border: '1px solid #2F439C',
            boxShadow: '0 8px 20px rgba(6, 20, 36, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {/* Límite superior de acento */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '5px',
            backgroundColor: '#8679AC'
          }} />

          {/* Icono + Etiqueta */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px',
            marginBottom: '14px',
            marginTop: '4px'
          }}>
            <span style={{ fontSize: '18px' }}>{item.icon}</span>
            <span style={{ 
              fontSize: '13px', 
              fontWeight: '700', 
              color: '#8679AC', 
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              {item.label}
            </span>
          </div>

          {/* Valor y Unidad */}
          <div style={{ 
            backgroundColor: '#061424', 
            padding: '10px 22px', 
            borderRadius: '12px',
            border: '1px solid #2F439C',
            minWidth: '120px',
            textAlign: 'center'
          }}>
            <span style={{ 
              fontSize: '26px', 
              fontWeight: '800', 
              color: '#FFFFFF' 
            }}>
              {item.value} <span style={{ fontSize: '15px', fontWeight: '700', color: '#8679AC' }}>{item.unit}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherCards;