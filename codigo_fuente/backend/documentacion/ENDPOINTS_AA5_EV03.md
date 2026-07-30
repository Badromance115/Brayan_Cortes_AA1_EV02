# ENDPOINTS DE LA API - GA7-220501096-AA5-EV03

Aprendiz: Brayan Nicolas Cortes Vanegas  
Proyecto: API REST para gestión de clientes  
URL base: `http://localhost:3000`

## 1. Estado del servicio

**Método:** GET  
**Endpoint:** `/api/status`  
**URL completa:** `http://localhost:3000/api/status`

**Descripción:** Permite verificar que el servicio web está activo.

**Respuesta esperada:**

```json
{
  "ok": true,
  "mensaje": "Servicio web activo",
  "data": {
    "evidencia": "GA7-220501096-AA5-EV03",
    "proyecto": "Diseño y desarrollo de servicios web - proyecto",
    "modulo": "Gestión de usuarios y clientes"
  }
}
```

## 2. Registrar usuario

**Método:** POST  
**Endpoint:** `/api/auth/register`  
**URL completa:** `http://localhost:3000/api/auth/register`

**Body JSON:**

```json
{
  "usuario": "brayan",
  "password": "Clave123"
}
```

**Descripción:** Permite registrar un usuario para el sistema.

## 3. Iniciar sesión

**Método:** POST  
**Endpoint:** `/api/auth/login`  
**URL completa:** `http://localhost:3000/api/auth/login`

**Body JSON:**

```json
{
  "usuario": "brayan",
  "password": "Clave123"
}
```

**Descripción:** Permite validar las credenciales del usuario.

## 4. Consultar clientes

**Método:** GET  
**Endpoint:** `/api/clientes`  
**URL completa:** `http://localhost:3000/api/clientes`

**Descripción:** Lista todos los clientes registrados.

## 5. Consultar cliente por ID

**Método:** GET  
**Endpoint:** `/api/clientes/:id`  
**Ejemplo:** `http://localhost:3000/api/clientes/1`

**Descripción:** Consulta la información de un cliente específico.

## 6. Crear cliente

**Método:** POST  
**Endpoint:** `/api/clientes`  
**URL completa:** `http://localhost:3000/api/clientes`

**Body JSON:**

```json
{
  "nombre": "Brayan Cortes",
  "correo": "brayan.cortes@example.com",
  "telefono": "3102250867",
  "direccion": "Bogota, Colombia",
  "estado": "activo"
}
```

**Descripción:** Crea un nuevo cliente en el sistema.

## 7. Actualizar cliente

**Método:** PUT  
**Endpoint:** `/api/clientes/:id`  
**Ejemplo:** `http://localhost:3000/api/clientes/1`

**Body JSON:**

```json
{
  "nombre": "Brayan Cortes Actualizado",
  "correo": "brayan.actualizado@example.com",
  "telefono": "3110000000",
  "direccion": "Bogota, Colombia",
  "estado": "activo"
}
```

**Descripción:** Actualiza los datos de un cliente existente.

## 8. Eliminar cliente

**Método:** DELETE  
**Endpoint:** `/api/clientes/:id`  
**Ejemplo:** `http://localhost:3000/api/clientes/1`

**Descripción:** Elimina un cliente registrado en el sistema.
