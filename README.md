# Control de Gastos

Aplicación web CRUD desarrollada para la materia Modelado y Diseño de Software.

## Tecnologías utilizadas

- Node.js
- Express
- MySQL / MariaDB
- HTML5
- CSS3
- JavaScript

## Funcionalidades

- Agregar gastos.
- Listar gastos.
- Eliminar gastos.
- Calcular el total gastado.
- Validación de datos desde el backend.

## Arquitectura

El proyecto utiliza una arquitectura en capas:

```
Frontend
      │
      ▼
Routes
      ▼
Controller
      ▼
Service
      ▼
Repository
      ▼
Base de datos
```

## Instalación

1. Clonar el repositorio.

```bash
git clone https://github.com/BranAs1/control-gastos.git
```

2. Instalar dependencias.

```bash
npm install
```

3. Crear la base de datos ejecutando el archivo:

```
database.sql
```

4. Ejecutar el servidor.

```bash
cd backend
node app.js
```

5. Abrir el frontend con Live Server.

## Autor

Brandon Suárez