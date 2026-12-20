# PreEntrega 5 - Backend II

## Descripción del proyecto

Es una API backend para una plataforma de eventos, inscripciones y reservas de tickets.

Se elige esta temática para realizar las entregas solicitadas en el curso de Backend II.

## Entidades principales

- User
- Event
- Session
- Ticket (reservas de cada event)

## Roles del proyecto a trabajar en las próximas entregas

**Admin**: con permisos generales sobre el sistema.
Podrá gestionar usuarios, categorías, eventos e inscripciones.
**Organizer**: crea y administra eventos.
**User**: consulta eventos o reserva tickets.

## Requisitos técnicos

- Node.js
- git
- una cuenta de **MongoDB Atlas**

## Instrucciones de instalación

```bash
git clone
npm install express dotenv mongoose bcrypt jsonwebtoken cookie-parser passport passport-jwt passport-local
npm install -D vitest supertest mongodb-memory-server 
completar .env.example .env  
npm run start:dev 
```

## Variables de entorno

Se definen en .env

En .env.example se encuentran disponibles los nombres de las variables que resultan necesarias para el funcionamiento de esta aplicación.

## Flujo de una petición

```bash
Cliente -> Routers -> Controllers -> Services -> Repositories -> DAO -> Model
```

- Routes: definen endpoints.
- Controllers: reciben request y devuelven response.
- Models: esquema del recurso.
- Services: manejan lógica de negocio.
- Repositories: organizan operaciones de datos.
- DAOs: interactúan con la persistencia.
<!-- DTOs: definen qué información se expone. -->
- Middlewares: procesan validaciones intermedias.

## Endpoint definidos en Preentregas para usar en Postmam

Con el servidor corriendo (por defecto en `http://localhost:3000`, salvo que haya cambiado `PORT` en `.env`):

### 1. Health Check

- **Método:** `GET`
- **Ruta:** `/api/health`
- **Descripción:** Verifica el estado operativo del servidor.
- **Body:** No requiere.
- **Respuestas:**
  - `200 OK`

    ```json
    {"status": "ok", "message": "Servidor activo"} 
    ```

### 2. Consultar eventos publicados

- **Método:** `GET`
- **Ruta:** `api/events`
- **Descripción:** Devuelve los eventos disponibles.
- **Body:** No requiere.
- **Respuestas:**
  - `200 OK`

    ```json
    "status": "success",
    "payload": 
        {
            "_id": "6ae593ad70a86c1a0fffca1c",
            "title": "Andres Calamaro",
            "description": "recital de Andres Calamaro",
            "date": "2026-10-30T00:00:00.000Z",
            "location": "Rosario",
            "capacity": 90,
            "qvendidas": 1,
            "status": "draft",
            "createdAt": "2026-10-31T07:07:25.284Z",
            "updatedAt": "2026-10-31T07:07:25.284Z",
            "__v": 0
        }
    ```

    Permite filtrar por: status, category, location, rango de fechas (dateFrom, dateTo)
    Soporta paginación y ordenamiento
    **Respuestas:**

    ```json
        "total": 9,
        "totalPages": 3,
        "page": 2,
        "limit": 3,
        "sort": "-date",
        "hasPrevPage": true,
        "hasNextPage": true,
        "prevPage": 1,
        "nextPage": 3
    ```

### 3. Crear Evento

- **Método:** `POST`
- **Ruta:** `api/events`
- **Descripción:** Crea un nuevo evento.
- **Body:**
  
  ```json
  {
    "title": "Readme",
    "description": "Descripcion para README",
    "date": "2026-11-15",
    "location": "Rosario",
    "capacity": 1000,
    "status": "draft"
  }
  ```

- **Respuestas:**
  - `201 Created`

    ```json
    {
    "status": "success",
    "payload": {
        "title": "Readme",
        "description": "Descripcion para README",
        "date": "2026-11-15T00:00:00.000Z",
        "location": "Rosario",
        "capacity": 1000,
        "qvendidas": 0,
        "status": "draft",
        "_id": "6aea5d26235753719af51b1d",
        "createdAt": "2026-11-03T22:16:06.067Z",
        "updatedAt": "2026-11-03T22:16:06.067Z",
        "__v": 0
    }
    }
    ```

### 4. Registro de usuario

- **Método:** `POST`
- **Ruta:** `/api/sessions/register`
- **Body:**

  ```json
  {
    "first_name": "Sol",
    "last_name": "Orbe",
    "email": "sol@mail.com",
    "password": "password123"
  }
  ```

- **Respuestas:**
  - `201 Created`

    ```json
    {
      "status": "success", 
      "payload": {
        "id": "6ae7457d764cdb3a1aefe21f", 
        "first_name": "Sol", 
        "last_name": "Orbe",
        "email": "`sol@mail.com`",
        "role": "user"}
    } 
    ```

  - `400 Bad Request`

    ```json
    {
      "status": "error",
      "message": "Faltan campos obligatorios"
    }
    ```

  - `409 Conflict`

    ```json
    {
      "status": "error",
      "message": "El correo electrónico ya está registrado"
    }
    ```

  - `500 Internal Server Error`

    ```json
    {
      "status": "error",
      "message": "Error interno del servidor"
    }
    ```

### 5. Login de usuario

- **Método:** `POST`
- **Ruta:** `/api/sessions/login`
- **Body:**

  ```json
  {
    "email": "nieves@mail.com",
    "password": "password123"
  }
  ```

- **Respuestas:**
  - `200 OK`

  ```json
  {
    "status": "success",
    "message": "Login Correcto"
  }
  ```

  - `401 Unauthorized`

    ```json
    {
    "status": "error",
    "message": "Email y contraseña son obligatorios"
    }
    ```

    ```json
    {
    "status": "error",
    "message": "Credenciales invalidas"
    }
    ```

### 6. Consultar usuario autenticado  

- **Método:** `GET`
- **Ruta:** `/api/sessions/current`
- **Body:**

  ```json
  {
    "email": "nieves@mail.com",
    "password": "password123"
  }
  ```

- **Respuestas:**
  - `200 OK`
  
   ```json
    {
    "status": "success",
    "payload": {
        "id": "6af2266f028781a0c5cbfaae",
        "email": "nieves@mail.com",
        "role": "user"
      }
    }
    ```

  - `401 Unauthorized`

    ```json
    {
    "status": "error",
    "message": "Unauthorized"
    }
    ```

    ```json
    {
      "status": "error",
      "message": "Faltan campos obligatorios"
    }
    ```

### 7. Logout usuario autenticado  

- **Método:** `POST`
- **Ruta:** `/api/sessions/logout`
- **Body:**
    vacío

- **Respuestas:**
  - `200 OK`
  
   ```json
    {
    "status": "success",
    "message": "Sesión cerrada correctamente"
    }
    ```

### 8.  Modificar eventos propios (organizer) o cualquier evento (admin)  

- **Método:** `PUT`
- **Ruta:** `/api/events/:eventId`
- **Ejemplo de Body:**
    {
    "title": "update del titulo",
    "description": "Descripcion para 30122026"
    }

- **Respuestas:**
  - `200 OK`
  - `403 Forbidden`
  
### 9.  Consultar todos los usuarios (admin)  

- **Método:** `GET`
- **Ruta:** ` /api/sessions`
- **Body:**
    vacío
- **Respuestas:**
  - `200 OK`
  - `403 Forbidden`

### 10. Consultar un evento publicado

- **Método:** `GET`
- **Ruta:** `api/events/:eventId`
- **Descripción:** Devuelve la información de un evento específico.
- **Body:** No requiere.
- **Respuestas:**
  - `200 OK`

    ```json
    {
      "status": "success",
      "payload": {
        "_id": "6b207c1c8d0ec30649fe516d",
        "title": "Organizado por Organizer TED",
        "description": "Descripcion para Organizer TED",
        "date": "2027-03-15T00:00:00.000Z",
        "location": "Rosario TED",
        "capacity": 1000,
        "category": "TED",
        "price": 80000,
        "status": "draft",
        "createdBy": "6b0c7f8241dc05b3e56582ed",
        "createdAt": "2027-12-14T23:30:36.796Z",
        "updatedAt": "2027-12-14T23:30:36.796Z",
        "__v": 0
      }
    }
    ```

  - `500 Internal Server Error`

    ``` json
    {
    "status": "error",
    "message": "Evento no encontrado"
    }
    ```

### 11.  Cancelar eventos propios (organizer) o cualquier evento (admin)

- **Método:** `PATCH`
- **Ruta:** `/api/events/:eventId/status`
- **Ejemplo de Body:**
    {
    "status": "cancelled"
    }

- **Respuestas:**
  - `200 OK`
  - `400 Status no válido`

## Matriz de permisos de acceso según el rol del usuario

| Acción | user | organizer | admin |
| ------- | :---: | :--------: | :-----: |
| Consultar eventos publicados | ✅ | ✅ | ✅ |
| Crear eventos | ❌ | ✅ | ✅ |
| Modificar eventos propios | ❌ | ✅ | ✅ |
| Modificar cualquier evento | ❌ | ❌ | ✅ |
| Ver todos los usuarios | ❌ | ❌ | ✅ |

Consultar eventos publicados: cualquier usuario puede consultar los eventos publicados, sin necesidad de autenticación.

Se utiliza el endpoint `GET /api/events` de acuerdo a lo comentado en el punto 2 de "Endpoint definidos en Preentregas para usar en Postmam".

Crear eventos: solo los usuarios con rol "organizer" o "admin" pueden crear eventos.

Se utiliza el endpoint `POST /api/events` de acuerdo a lo comentado en el punto 3 de "Endpoint definidos en Preentregas para usar en Postmam".

Si un usuario con el rol "user", se devuelve un error **403 Forbidden**.

Modificar eventos propios: los usuarios con rol "organizer" pueden modificar los eventos que ellos mismos han creado.

Se utiliza el endpoint `PUT /api/events/:eventId` de acuerdo a lo comentado en el punto 8 de "Endpoint definidos en Preentregas para usar en Postmam"

Modificar cualquier evento: solo los usuarios con rol "admin" pueden modificar cualquier evento, independientemente de quién lo haya creado.

Se utiliza el endpoint `PUT /api/events/:eventId` de acuerdo a lo comentado en el punto 8 de "Endpoint definidos en Preentregas para usar en Postmam"

Ver todos los usuarios: solo los usuarios con rol "admin" pueden ver la lista completa de usuarios registrados en la plataforma.

Se utiliza el endpoint `GET /api/sessions` de acuerdo a lo comentado en el punto 9 de "Endpoint definidos en Preentregas para usar en Postmam"

## Ejemplos de casos de prueba en

  Casos a probar antes de entregar.pdf

## Instrucciones para ejecutar los tests

```bash
npm run test
```

```bash
Los tests son aislados: usan una base de datos en memoria que se destruye después de cada test.
Respuesta:
  tests/users.test.js (3 tests) 2144ms
   ✓ POST api/sessions/register (3)
   ✓ debería registrar un usuario y devolver 201 con los datos sin password 173ms
   ✓ debería devolver 409 si el email ya está registrado 72ms
   ✓ debería devolver 400 si faltan campos obligatorios 6ms
  Test Files  1 passed (1)
      Tests  3 passed (3)
    Start at  08:36:28
```

## Estructura actual

```bash
BE II - PreEntrega3/
├── src/
│   ├── config/
│   │   ├── config.js
│   │   └── database.js
│   │   └── passport.config.js
│   ├── controllers/
│   │   ├── events.controller.js
│   │   ├── health.controller.js
│   │   └── sessions.controller.js
│   ├── dao/
│   │   ├── events.dao.js
│   │   └── users.dao.js
│   ├── middlewares/
│   │   ├──auth.middlewares.js
│       ├──authorize.middlewares.js
│   │   └──passport.middleware.js
│   ├── models/
│   │   ├── events.model.js
│   │   ├── sessions.model.js
│   │   └── users.model.js
│   ├── repositories/
│   │   ├── events.repository.js
│   │   └── sessions.repository.js
│   ├── routes/
│   │   ├── events.routes.js
│   │   ├── health.routes.js
│   │   ├── sessions.routes.js
│   │   ├── tickets.routes.js
│   ├── services/
│   │   ├── events.services.js
│   │   └── sessions.services.js
│   ├── utils/
│   │   └── hash.js
│   │   └── jwt.js
│   ├── app.js
│   └── server.js
├── tests/
│   ├── setup.js
│   └── users.test.js
├── vite.config.js
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

-----------------

| Acción | user | organizer | admin |
| ------- | ----- | ---------- | ------- |
| Consultar eventos publicados | ✅ | ✅ | ✅ |
| Crear eventos | ❌ | ✅ | ✅ |
| Modificar eventos propios | ❌ | ✅ | ✅ |
| Modificar cualquier evento | ❌ | ❌ | ✅ |
| Ver todos los usuarios | ❌ | ❌ | ✅ |
