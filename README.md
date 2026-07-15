# Orion Global Inventory Dashboard

Orion es una aplicación *full-stack* moderna para el monitoreo de la cadena de suministro logístico a nivel global.

Consta de:
- **Frontend**: Next.js 16 (Turbopack) con React 19 y TailwindCSS.
- **Backend**: FastAPI (Python) que proporciona la API REST.
- **Base de Datos**: PostgreSQL 16.
- **ORM & Migraciones**: SQLAlchemy 2.0 (Async) y Alembic.

El proyecto está completamente Dockerizado para facilitar el despliegue local.

---

## 🛠️ Requisitos Previos

Necesitas tener instalados en tu sistema:
- **Docker Desktop** (Asegúrate de que el motor/daemon esté ejecutándose).
- **Git** (Opcional, para control de versiones).

---

## 🚀 Pasos de Ejecución (Con Docker)

Sigue estos pasos para arrancar toda la infraestructura (Base de datos, Backend y Frontend):

### 1. Configurar Variables de Entorno

En la raíz del proyecto, copia la plantilla `.env-example` y crea un archivo `.env`:
*(En Windows puedes simplemente copiar y pegar el archivo y renombrarlo, o usar el siguiente comando)*
```bash
cp .env-example .env
```
Este archivo contendrá las credenciales de la base de datos y la configuración del API.

### 2. Levantar los contenedores

Con **Docker Desktop ejecutándose**, abre una terminal en la raíz del proyecto y ejecuta:
```bash
docker compose up --build -d
```
Esto construirá las imágenes e iniciará los servicios en segundo plano (`-d`). 

> 💡 **Nota:** La primera vez puede tardar unos minutos en descargar las imágenes base de Node, Python y PostgreSQL.

### 3. Aplicar Migraciones a la Base de Datos

Una vez que los contenedores estén corriendo, necesitamos inicializar el esquema de la base de datos.
Ejecuta las migraciones de Alembic dentro del contenedor del backend:
```bash
docker compose exec backend alembic upgrade head
```

### 4. Poblar la Base de Datos (Seeders)

Para tener datos realistas y poder probar la interfaz correctamente, corre el script de *seed*:
```bash
docker compose exec backend python -m seeds.seed
```

### 5. Acceder a la Aplicación

¡Todo listo! Ya puedes visitar la aplicación localmente:
- 🌐 **Frontend (Dashboard):** [http://localhost:3000](http://localhost:3000)
- ⚙️ **Backend API (Swagger Docs):** [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 🛑 Detener la Aplicación

Cuando termines de trabajar, puedes detener los contenedores con:
```bash
docker compose down
```
*(Si usas `-v`, se eliminará el volumen de la base de datos y perderás los datos. `docker compose down` sin banderas mantiene los datos para la siguiente vez).*

---

## 💻 Desarrollo Manual (Sin Docker)

Si prefieres desarrollar sin Docker (aunque Docker sigue siendo necesario para la Base de Datos):

**Base de datos:**
```bash
docker compose up db -d
```

**Backend (Python):**
```bash
cd backend
python -m venv venv
venv\Scripts\activate      # En Windows
pip install -r requirements.txt
alembic upgrade head
python -m seeds.seed
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Frontend (Next.js):**
```bash
cd frontend
npm install
npm run dev
```
