# Diseño y desarrollo de servicios web - GA7-220501096-AA5-EV03

## 1. Datos generales

**Aprendiz:** Brayan Nicolas Cortes Vanegas  
**Evidencia:** GA7-220501096-AA5-EV03  
**Nombre del proyecto:** API REST para gestión de clientes del proyecto formativo  
**Tecnología principal:** Node.js con Express

## 2. Introducción

En esta evidencia se realiza el diseño y desarrollo de los servicios web necesarios para apoyar las características del software del proyecto formativo. La solución propuesta corresponde a una API REST que permite gestionar usuarios y clientes mediante operaciones HTTP.

La API permite registrar usuarios, iniciar sesión y administrar clientes mediante operaciones de consulta, creación, actualización y eliminación.

## 3. Objetivo general

Diseñar y codificar servicios web tipo API REST para el proyecto formativo, aplicando buenas prácticas de organización, documentación y versionamiento.

## 4. Objetivos específicos

- Crear una API REST utilizando Node.js y Express.
- Implementar servicios para autenticación básica de usuarios.
- Implementar servicios CRUD para la gestión de clientes.
- Documentar cada endpoint de la API.
- Utilizar Git y GitHub como herramientas de versionamiento.

## 5. Alcance de la API

La API cubre las siguientes funcionalidades:

- Verificación del estado del servicio.
- Registro de usuarios.
- Inicio de sesión.
- Consulta general de clientes.
- Consulta de cliente por ID.
- Creación de clientes.
- Actualización de clientes.
- Eliminación de clientes.

## 6. Arquitectura del proyecto

El proyecto está organizado por capas:

- **Rutas:** definen las URLs y métodos HTTP.
- **Controladores:** reciben las peticiones y devuelven respuestas.
- **Servicios:** contienen la lógica principal del sistema.
- **Utilidades:** manejan respuestas y validaciones.
- **Middleware:** maneja rutas no encontradas y errores generales.
- **Data:** almacena la información en un archivo JSON para efectos académicos.

## 7. Métodos HTTP utilizados

| Método | Uso en el proyecto |
|---|---|
| GET | Consultar información |
| POST | Crear registros o iniciar procesos |
| PUT | Actualizar registros existentes |
| DELETE | Eliminar registros |

## 8. Endpoints desarrollados

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/status | Verifica que la API está activa |
| POST | /api/auth/register | Registra un usuario |
| POST | /api/auth/login | Inicia sesión |
| GET | /api/clientes | Consulta todos los clientes |
| GET | /api/clientes/:id | Consulta un cliente por ID |
| POST | /api/clientes | Crea un cliente |
| PUT | /api/clientes/:id | Actualiza un cliente |
| DELETE | /api/clientes/:id | Elimina un cliente |

## 9. Validaciones implementadas

La API valida los siguientes datos:

- Campos obligatorios en registro de usuario.
- Longitud mínima de contraseña.
- Formato de correo electrónico.
- Campos obligatorios para clientes.
- Evita registrar usuarios duplicados.
- Evita registrar clientes con correos repetidos.
- Responde cuando un cliente no existe.

## 10. Respuestas de la API

La API devuelve respuestas en formato JSON. Las respuestas exitosas tienen la siguiente estructura:

```json
{
  "ok": true,
  "mensaje": "Operación realizada correctamente",
  "data": {}
}
```

Las respuestas con error tienen la siguiente estructura:

```json
{
  "ok": false,
  "mensaje": "Descripción del error",
  "errores": []
}
```

## 11. Versionamiento

El proyecto fue preparado para ser gestionado con Git y publicado en GitHub, cumpliendo con el lineamiento de uso de herramientas de versionamiento.

Repositorio esperado:

```text
https://github.com/Badromance115/Brayan_Cortes_AA5_EV03
```

## 12. Conclusión

La evidencia permite demostrar el diseño y desarrollo de servicios web para el proyecto formativo. La API desarrollada organiza el código por responsabilidades, documenta sus endpoints principales y permite probar las operaciones necesarias para gestionar usuarios y clientes.
