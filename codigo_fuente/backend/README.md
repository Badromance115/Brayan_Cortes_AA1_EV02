# GA7-220501096-AA5-EV03 - Diseño y desarrollo de servicios web - proyecto

Aprendiz: **Brayan Nicolas Cortes Vanegas**  
Evidencia: **GA7-220501096-AA5-EV03**  
Proyecto: **API REST para gestión de clientes del proyecto formativo**

## Descripción

Este proyecto implementa una API REST desarrollada con **Node.js** y **Express**. La API permite gestionar usuarios de acceso y clientes, aplicando endpoints para registro, autenticación, consulta, creación, actualización y eliminación de información.

La evidencia cumple con el desarrollo de servicios web requeridos para el proyecto formativo, incluyendo documentación de endpoints y uso de herramienta de versionamiento mediante Git y GitHub.

## Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- JSON como almacenamiento local
- Git y GitHub
- Postman para pruebas opcionales

## Instalación

```bash
npm install
```

## Ejecución en modo desarrollo

```bash
npm run dev
```

## Ejecución normal

```bash
npm start
```

## URL base

```text
http://localhost:3000
```

## Endpoints principales

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/status | Verifica si el servicio está activo |
| POST | /api/auth/register | Registra un usuario |
| POST | /api/auth/login | Inicia sesión |
| GET | /api/clientes | Lista todos los clientes |
| GET | /api/clientes/:id | Consulta un cliente por ID |
| POST | /api/clientes | Crea un cliente |
| PUT | /api/clientes/:id | Actualiza un cliente |
| DELETE | /api/clientes/:id | Elimina un cliente |

## Estructura del proyecto

```text
Brayan_Cortes_AA5_EV03
├── data
│   └── db.json
├── documentacion
│   ├── DISENO_SERVICIOS_WEB_AA5_EV03.md
│   └── ENDPOINTS_AA5_EV03.md
├── postman
│   └── GA7-AA5-EV03-servicios-proyecto.postman_collection.json
├── scripts
│   └── test-api.js
├── src
│   ├── controllers
│   ├── middleware
│   ├── routes
│   ├── services
│   ├── utils
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── ENLACE_REPOSITORIO.txt
├── package.json
└── README.md
```

## Repositorio

```text
https://github.com/Badromance115/Brayan_Cortes_AA5_EV03
```
