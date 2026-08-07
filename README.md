# 🌤️ Estación Meteorológica - Dashboard en Tiempo Real

Una aplicación web moderna e interactiva desarrollada con **React** y **Vite**, conectada a **Supabase** para el monitoreo y visualización en tiempo real de variables ambientales recogidas por una estación meteorológica.

---

## 🚀 Características Principales

* **Monitoreo en Tiempo Real:** Muestra las últimas lecturas de temperatura, presión atmosférica y humedad ambiental.
* **Agrupación Inteligente de Datos:** Organiza y consolida automáticamente los registros individuales recibidos por minuto en una tabla histórica limpia.
* **Actualización Automática:** Realiza peticiones periódicas a la base de datos para mostrar información siempre actualizada sin necesidad de recargar la página.
* **Interfaz Minimalista y Responsive:** Diseñada con una paleta de colores limpia y adaptada para ser consultada tanto en dispositivos móviles como en pantallas de escritorio.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React (con Vite)
* **Estilos:** CSS3 / Inline Styles
* **Base de Datos / Backend:** Supabase (PostgreSQL)
* **Control de Versiones:** Git & GitHub

---

## 📂 Estructura del Proyecto

```text
weather-dashboard/
├── src/
│   ├── api/
│   │   └── supabase.js       # Configuración y consultas a Supabase
│   ├── components/
│   │   └── WeatherCards.jsx  # Tarjetas de lecturas principales
│   ├── pages/
│   │   └── Dashboard.jsx     # Vista principal de la aplicación
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md-