# Fábrica de Maniquíes - Backend API

Este proyecto es el backend para el sistema de gestión de la Fábrica de Maniquíes, desarrollado como proyecto académico. Proporciona una API REST robusta que interactúa con una base de datos MySQL relacional y abastece de datos al frontend en React.

##  Tecnologías Utilizadas

* **Node.js**: Entorno de ejecución para JavaScript.
* **Express.js**: Framework para el direccionamiento y manejo de servidores HTTP.
* **MySQL2**: Driver de conexión a la base de datos (utilizando Pool de conexiones y Promesas).
* **CORS**: Middleware para permitir peticiones seguras desde el frontend.
* **Nodemon**: Herramienta de desarrollo para el reinicio automático del servidor.

---
## Pre-requisitos y Configuración
    
* **1. Clonar e instalar dependencias**
    npm install

* **2. Configurar la Base de Datos**
    Abrí el archivo src/config/db.js y modificá las credenciales de acceso según tu configuración local

* **3. Arrancar el Backend**
    npm run dev