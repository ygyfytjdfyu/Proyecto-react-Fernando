# Directorio de Usuarios - Comentarios

## Descripción
Proyecto desarrollado con **React + Vite + JavaScript** que consume datos del endpoint `/comments` de la API pública JSONPlaceholder.

## Tecnologías utilizadas
- React 18
- Vite
- Bootstrap 5
- JavaScript (JSX)

## API consumida
**URL:** https://jsonplaceholder.typicode.com/comments

Los datos se obtienen con `fetch()` dentro de un `useEffect` al cargar la página.

## Funcionalidades
- Muestra los primeros 10 comentarios de la API en una tabla
- Buscador en tiempo real por nombre, email o contenido
- Pantalla de carga mientras se obtienen los datos
- Diseño responsive con Bootstrap 5

## Estructura del proyecto
```
directorio-usuarios/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── TablaComentarios.jsx
│   ├── data/
│   │   └── comentariosData.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrir en el navegador: `http://localhost:5173`

## Columnas de la tabla
| POST ID | ID | NOMBRE | EMAIL | COMENTARIO |
|---------|----|--------|-------|------------|
| Número del post | ID del comentario | Nombre del autor | Email | Texto del comentario |
