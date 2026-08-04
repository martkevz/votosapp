# 👑 VotosApp - Reina y Rey de la Escuela 2026

Sistema web para la gestión de un concurso de **Reina y Rey de una escuela**, desarrollado con **React + TypeScript + Supabase**, que permite administrar participantes, registrar votos, generar reportes y mostrar un ranking público en tiempo real.

---

# Demo

🔗 https://stupendous-bublanina-c78352.netlify.app/

---

# Descripción

**VotosApp** es una aplicación web diseñada para administrar un concurso escolar de elección de una reina y un rey.

El sistema posee dos tipos de acceso:

- **Vista pública**, donde cualquier usuario puede consultar el ranking de participantes y utilizar una calculadora de conversión entre dinero y votos.
- **Vista administrativa**, protegida mediante autenticación, que permite gestionar completamente el concurso.

La aplicación utiliza **Supabase** como Backend as a Service (BaaS), aprovechando:

- Autenticación.
- Base de datos PostgreSQL.
- Consultas en tiempo real (Realtime).
- Almacenamiento centralizado de la información.

---

# Características principales

## Vista pública

- Ranking actualizado en tiempo real.
- Visualización de participantes.
- Cantidad de votos por participante.
- Calculadora de conversión:
  - Dinero → Votos.
  - Votos → Dinero.

---

## Vista administrativa

- Inicio de sesión.
- Dashboard administrativo.
- CRUD de participantes.
- Registro de votos.
- Eliminación de votos.
- Visualización de votos acumulados por participante.
- Visualización del dinero recaudado por participante.
- Total general de votos.
- Total general monetario recaudado.
- Exportación a PDF.
- Exportación a Excel.
- Ordenamiento por:
  - Mayor cantidad de votos.
  - Nombre.
  - Grado.
- Calculadora de conversión:
  - Dinero → Votos.
  - Votos → Dinero.
- Actualización en tiempo real mediante Supabase Realtime.

---

# Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| React | Frontend |
| TypeScript | Tipado estático |
| Vite | Build Tool |
| TailwindCSS | Diseño de interfaz |
| React Router | Navegación |
| React Query | Manejo de consultas y caché |
| Supabase | Backend as a Service |
| PostgreSQL | Base de datos |
| Lucide React | Iconografía |
| jsPDF | Exportación de PDF |
| SheetJS (xlsx) | Exportación de Excel |

---

# Dependencias

```bash
npm install react-router
npm install react-router-dom

npm install @tanstack/react-query

npm install @supabase/supabase-js

npm install tailwindcss @tailwindcss/vite

npm install xlsx

npm install jspdf

npm install lucide-react
```

---

# Estructura del proyecto

```text
votosapp/
│
├── node_modules/
├── public/
└── src/
    ├── app/
    ├── assets/
    ├── features/
    ├── layouts/
    ├── lib/
    ├── routes/
    ├── shared/
    ├── types/
    ├── App.css
    ├── App.tsx
    ├── index.css
    └── main.tsx
```

---

# Capturas de pantalla

## Inicio de sesión

![Login](docs/login.png)

---

## Vista pública

![Vista pública](docs/public-dashboard.png)

---

## Dashboard administrativo

![Dashboard](docs/dashboard.png)

---

## Gestión de participantes (CRUD)

![CRUD](docs/crud.png)

---

## Registro de votos

![Registrar votos](docs/add-votes.png)

---

## Eliminación de votos

![Restar votos](docs/remove-votes.png)

---

## Calculadora de conversión

![Conversor](docs/converter.png)

---

## Exportación a PDF

![PDF](docs/pdf.png)

---

## Exportación a Excel

![Excel](docs/excel.png)

---

# Conversión de votos

El sistema trabaja con un precio configurable para cada voto almacenado en la tabla **Settings** de Supabase.

Por defecto:

```text
1 voto = $0.05
```

El administrador puede registrar votos ingresando:

- Cantidad de votos.
- Cantidad de dinero.

El sistema realiza automáticamente la conversión correspondiente en ambos sentidos.

---

# Actualización en tiempo real

Gracias a **Supabase Realtime**, cualquier modificación realizada por un administrador se refleja inmediatamente en todas las sesiones conectadas.

Por ejemplo:

- Agregar participantes.
- Editar participantes.
- Eliminar participantes.
- Registrar votos.
- Restar votos.

Los cambios aparecen automáticamente tanto en el Dashboard administrativo como en la vista pública.

---

# Base de datos

La base de datos fue diseñada en **PostgreSQL** utilizando **Supabase**.

El proyecto incluye las siguientes tablas:

- Profiles
- Participants
- Settings
- Vote Movements
- Audit Logs

Además incorpora:

- ENUMS
- Constraints (CHECK)
- Índices
- Triggers
- Views

---

# Trigger de actualización automática

Cada vez que se registra un movimiento en la tabla:

```text
vote_movements
```

se ejecuta automáticamente un trigger que actualiza:

- Total de votos.
- Dinero recaudado.

del participante correspondiente.

Esto evita realizar actualizaciones manuales sobre la tabla **participants**, manteniendo la información siempre sincronizada.

---

# Vista (VIEW)

Se creó la vista:

```text
participant_ranking
```

que devuelve el ranking ordenado automáticamente por la cantidad de votos obtenidos.

---

# Script de base de datos

El proyecto incluye un script SQL para crear toda la estructura de la base de datos en Supabase.

Este script contiene:

- Creación de extensiones.
- ENUMS.
- Tablas.
- Índices.
- Triggers.
- Views.
- Inserción de configuraciones iniciales.

Puede consultarse en:

```text
database.sql
```

---

# Instalación

Clonar el repositorio:

```bash
git clone https://github.com/martkevz/votosapp.git
```

Entrar al proyecto:

```bash
cd votosapp
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

---

# Despliegue

Aplicación desplegada en **Netlify**.

🔗 https://stupendous-bublanina-c78352.netlify.app/

---

# Autores

| Autor | Contribución |
|--------|--------------|
| **Jennifer Pleitez** | Desarrollo Frontend con React, diseño UI/UX, Dashboard, Vista Pública, Conversor de votos, Componentes reutilizables, Modales, Integración visual y experiencia de usuario. |
| **Kevin Martínez** | Desarrollo Backend con Supabase, diseño de base de datos PostgreSQL, autenticación, integración con React Query, actualización en tiempo real, exportación a PDF y Excel, lógica de negocio y funcionalidades administrativas. |

---

# Licencia

Este proyecto fue desarrollado con fines académicos para la gestión del concurso **Reina y Rey de la Escuela 2026**.