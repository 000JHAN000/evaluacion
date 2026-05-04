# Sistema de Reservas Multitenant

**Autor:** Jhan Carlos Anacona Salinas  
**Ficha:** ADSO 3063290  
**Tecnologías:** NestJS 11 (Backend) + Angular 17 (Frontend) + PostgreSQL + Redis/BullMQ

---

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu equipo:

| Software | Versión recomendada | Descarga |
|----------|---------------------|----------|
| Node.js | 18.x o superior | https://nodejs.org |
| PostgreSQL | 15 o superior | https://www.postgresql.org/download/ |
| Redis | 7.x (opcional para demo básica) | https://redis.io/download |
| npm | Incluido con Node.js | - |

> **Nota importante:** Redis solo es obligatorio si vas a usar las colas BullMQ. Para la demostración del examen, el backend funciona igual aunque Redis no esté disponible.

---

## Estructura del Proyecto

```
evaluacion/
├── backend/          # API REST con NestJS
│   ├── src/
│   │   ├── domain/         # Entidades puras (Reserva, Sucursal, Franja)
│   │   ├── application/    # Servicios, Strategy, Observer
│   │   ├── infrastructure/ # Repositorios, Migraciones, BullMQ, Nodemailer
│   │   └── presentation/   # Controllers, DTOs, Guards, Swagger
│   ├── .env                # Variables de entorno
│   ├── seed.ts             # Script para poblar la base de datos
│   └── package.json
├── frontend/         # Aplicación con Angular 17
│   ├── src/app/
│   │   ├── core/           # Interceptor y Servicios
│   │   ├── features/       # Formulario de reservas
│   │   └── shared/         # Modelos tipados
│   └── package.json
├── docker-compose.yml
└── README.md
```

---

## Paso 1: Configurar la Base de Datos (PostgreSQL)

1. Abre **pgAdmin 4** o la consola de PostgreSQL (`psql`).
2. Crea la base de datos con el nombre exacto:

```sql
CREATE DATABASE reservas;
```

3. Verifica que el archivo `backend/.env` tenga los datos correctos de conexión:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=postgres
DB_NAME=reservas
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=super-secret-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
```

> Si tu usuario de PostgreSQL tiene otra contraseña, cámbiala en el archivo `.env`.

---

## Paso 2: Levantar el Backend

Abre una terminal (PowerShell o CMD) y ejecuta los siguientes comandos en orden:

```powershell
cd "C:\Users\anaco\OneDrive\Desktop\evaluacion\backend"
npm install
```

Después de instalar las dependencias, corre el **seed** para crear los datos de prueba (Tenant, Sucursal y Franja):

```powershell
npm run seed
```

Verás en consola:
```
Sucursal creada: 22222222-2222-2222-2222-222222222222
Franja creada: 33333333-3333-3333-3333-333333333333
Seed finalizado.
```

Finalmente, inicia el servidor:

```powershell
npm run start:dev
```

El backend quedará disponible en:
- **API:** http://localhost:3000
- **Swagger (Documentación):** http://localhost:3000/api/docs

---

## Paso 3: Levantar el Frontend

Abre una **segunda terminal** sin cerrar la del backend y ejecuta:

```powershell
cd "C:\Users\anaco\OneDrive\Desktop\evaluacion\frontend"
npm install --legacy-peer-deps
npx ng serve
```

> Se usa `--legacy-peer-deps` para evitar conflictos de versiones entre dependencias de Angular 17.

El frontend quedará disponible en:
- **URL:** http://localhost:4200

---

## Paso 4: Probar la Aplicación

1. Abre tu navegador en http://localhost:4200
2. Verás el formulario de **Nueva Reserva**.
3. Los campos de **Sucursal ID** y **Franja ID** ya vienen llenos con los datos del seed.
4. Completa tu nombre, email, teléfono y cantidad de sillas.
5. Presiona **"Crear Reserva"**.
6. Si todo está correcto, verás el mensaje: **"¡Reserva creada exitosamente!"**

---

## Modo Demo (Sin JWT)

Para efectos del examen, el `TenantGuard` está configurado para que **si no envías token**, automáticamente asigne el Tenant por defecto:

```
Tenant ID por defecto: 11111111-1111-1111-1111-111111111111
```

Esto permite que el instructor o jurado pruebe la reserva directamente sin necesidad de autenticarse.

---

## Levantar con Docker (Opcional)

Si prefieres usar Docker en lugar de instalar PostgreSQL localmente:

1. Asegúrate de tener [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y corriendo.
2. Desde la raíz del proyecto ejecuta:

```powershell
cd "C:\Users\anaco\OneDrive\Desktop\evaluacion"
docker-compose up --build
```

Esto levantará:
- PostgreSQL en el puerto `5432`
- Redis en el puerto `6379`
- La aplicación NestJS en el puerto `3000`

> Recuerda ejecutar el seed dentro del contenedor si es la primera vez:
> ```powershell
> docker exec -it reservas-app sh
> npm run seed
> ```

---

## Solución de Problemas Comunes

### 1. Error: `ng no se reconoce como un comando interno`

**Causa:** Angular CLI no está instalado globalmente.  
**Solución:** Usa `npx` para ejecutarlo localmente:

```powershell
npx ng serve
```

### 2. Error: `karma-chrome-headless no encontrado` durante `npm install`

**Causa:** Paquete inexistente en el registro de npm.  
**Solución:** Ya fue corregido en el `package.json`. Si persiste, usa:

```powershell
npm install --legacy-peer-deps
```

### 3. Error de CORS en el navegador

**Causa:** El frontend intenta hablar con el backend desde otro origen.  
**Solución:** Ya está corregido en `backend/src/main.ts` con `app.enableCors()`. Si sigues viendo el error, verifica que el backend esté corriendo en `http://localhost:3000`.

### 4. Error: `ECONNREFUSED 127.0.0.1:6379`

**Causa:** Redis no está corriendo.  
**Solución:** Para la demo del examen, el backend puede funcionar sin Redis. Si deseas usarlo, instálalo o lévantalo con Docker:

```powershell
docker run -d -p 6379:6379 --name redis redis:7-alpine
```

### 5. Error: `La franja no existe` o `Sucursal no encontrada`

**Causa:** La base de datos está vacía.  
**Solución:** Ejecuta el seed:

```powershell
cd backend
npm run seed
```

---

## Endpoints Principales (Swagger)

Una vez el backend esté corriendo, puedes probar los endpoints desde el navegador:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/reservas` | Crear una nueva reserva |
| PATCH | `/reservas/:id/confirmar` | Confirmar reserva (con bloqueo pesimista) |

Documentación interactiva: http://localhost:3000/api/docs

---

## Tecnologías y Patrones Implementados

- **Arquitectura de 4 capas:** Dominio, Aplicación, Infraestructura, Presentación
- **Multi-tenant:** Discriminator Column (`tenant_id`) en todas las tablas
- **Trigger Anti-Overbooking:** SQL en PostgreSQL que previene exceder la capacidad
- **Bloqueo Pesimista:** `FOR UPDATE` en la transacción de confirmación
- **Patrón Strategy:** Políticas de cobro (Sin Garantía / Garantía Tarjeta)
- **Patrón Observer:** EventEmitter para auditoría y notificaciones por correo
- **Angular Signals:** Estado reactivo en el frontend
- **Validador Asíncrono:** Disponibilidad de sillas en tiempo real

---

> Proyecto desarrollado como evidencia de práctica para el programa de Análisis y Desarrollo de Software (ADSO).
