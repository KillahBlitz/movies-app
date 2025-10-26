# Películas — App de cartelera (ASP.NET Core + React)

Proyecto de ejemplo que combina un backend en ASP.NET Core y un frontend en React para mostrar una cartelera de películas.

## ¿Qué es?
Esta aplicación demuestra una arquitectura típica de SPA (Single Page Application):

- Backend: API REST construida con ASP.NET Core (proyecto en `PeliculasAPI/`).
- Frontend: Aplicación React (tipo Create React App / Vite) ubicada en `react-peliculas/`.

La app permite listar películas (cartelera) y sirve como punto de partida para añadir funcionalidades como CRUD, autenticación, y conexión a una base de datos.

## Estructura principal

- `PeliculasAPI/` — Proyecto ASP.NET Core (API). Contiene controladores, configuración y launch settings.
- `react-peliculas/` — Cliente React (frontend) con componentes en `src/Peliculas`.

## Requisitos

- .NET SDK (se recomienda la versión que usa el proyecto; por ejemplo, .NET 8 según la carpeta `bin/Debug/net8.0/`).
- Node.js (versión LTS recomendada) y npm o yarn.

## Cómo ejecutar (desarrollo)

1. Arrancar el backend (API):

```powershell
cd PeliculasAPI
dotnet restore
dotnet run
```

Esto levantará la API en la dirección y puerto configurados (por defecto Kestrel). Revisa `Properties/launchSettings.json` o la salida de `dotnet run` para el puerto exacto.

2. Arrancar el frontend (React):

```powershell
cd react-peliculas
npm install
npm start
```

Por defecto, la app de React suele iniciarse en `http://localhost:3000`. Asegúrate de que las llamadas a la API apunten al puerto donde corre el backend (puedes configurar un proxy o usar variables de entorno).

## Notas

- Si deseas servir la app de React desde el backend en producción, genera el build (`npm run build`) y configura el proyecto ASP.NET Core para servir los archivos estáticos desde la carpeta `build`/`dist`.
- Este repositorio es un punto de partida: añadir persistencia (base de datos), autenticación, validación y manejo de errores son pasos naturales a seguir.

## Licencia

Proyecto de ejemplo — sin licencia específica (añade la tuya si lo vas a publicar).

---

Si quieres, puedo:
- Añadir instrucciones más detalladas (env vars, proxy, puertos concretos).
- Integrar el build del frontend para servirlo desde el backend.
- Crear un script de inicio único para desarrollo.

Dime cuál prefieres y lo agrego.