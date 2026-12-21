# Guía de Planificación e Integración
**Stack común:** React 18 + Vite 6 + Supabase (PostgreSQL + Auth + RLS)

---

## 1. Objetivo
Unificar los 8 módulos desarrollados por separado sobre la plantilla base en **un único repositorio de GitHub** y **un único proyecto de Supabase**.

---

## 2. Reglas generales de integración
1. **Una sola aplicación:** Ningún equipo entrega un proyecto React separado; todos los módulos viven en este repositorio.
2. **Aislamiento de código:** Cada grupo trabaja únicamente dentro de su carpeta en `src/modules/<id>/`, su controlador en `src/services/` y su script en `supabase/`. **No modificar** `StudentModule.jsx`, `styles.css` ni archivos de otros grupos.
3. **Autenticación unificada:** Se utiliza el inicio de sesión global (`src/components/Auth.jsx`) gestionado por `App.jsx`. Cada módulo recibe `{ session }` como prop y **no debe crear pantallas de login propias** (excepción: **Grupo 5 — Reporte anónimo de daños**, que opera sin sesión obligatoria).
4. **Estilos:** Reutilizar las clases globales de `src/styles.css` (`module-page`, `panel`, `split`, `table-wrap`, `message`, `status`). Si se requieren estilos propios, crear un archivo `.css` dentro de la carpeta del módulo usando prefijos propios (ej. `.g3-card`).
5. **Seguridad:** Prohibido subir `.env.local` o claves privadas (`service_role`, `sb_secret_*`). Usar siempre el cliente compartido `src/lib/supabase.js`.

---

## 3. Estructura oficial de directorios

```text
labfis-soporte/
├── docs/
│   └── GUIA_INTEGRACION.md          # Esta guía
├── supabase/
│   ├── 00_tablas_compartidas.sql    # Tablas maestras (perfiles, laboratorios, equipos)
│   ├── 01_objetos_a.sql             # Grupo 1
│   ├── 02_objetos_b.sql             # Grupo 2
│   ├── 03_prestamos_a.sql           # Grupo 3
│   ├── 04_prestamos_b.sql           # Grupo 4
│   ├── 05_reporte_danos.sql         # Grupo 5
│   ├── 06_incidencias.sql           # Grupo 6
│   ├── 07_espacios.sql              # Grupo 7
│   └── 08_soporte.sql               # Grupo 8
├── src/
│   ├── lib/supabase.js              # Cliente único de Supabase (NO modificar)
│   ├── components/Auth.jsx          # Inicio de sesión único global
│   ├── services/                    # Controladores de acceso a datos por módulo
│   │   ├── catalogosService.js      # Consultas compartidas (laboratorios y equipos)
│   │   └── <modulo>Service.js       # Controlador propio de cada grupo
│   ├── modules/
│   │   ├── config.js                # Registro oficial de los 8 módulos
│   │   ├── objetos-a/               # Grupo 1
│   │   ├── objetos-b/               # Grupo 2
│   │   ├── prestamos-a/             # Grupo 3
│   │   ├── prestamos-b/             # Grupo 4
│   │   ├── danos/                   # Grupo 5
│   │   ├── incidencias/             # Grupo 6
│   │   ├── espacios/                # Grupo 7
│   │   └── soporte/                 # Grupo 8
│   ├── App.jsx                      # Programa principal (enrutamiento por MODULE_VIEWS)
│   └── styles.css                   # Estilos globales
└── package.json
```

---

## 4. Base de datos unificada

### A. Tablas maestras compartidas (`supabase/00_tablas_compartidas.sql`)
Para que todos los módulos manejen exactamente los mismos espacios, equipos y usuarios, **todos deben enlazar sus tablas mediante llaves foráneas (`FOREIGN KEY`)** a estas 3 tablas ya creadas:
- **`public.perfiles`**: `id` (enlazado a `auth.users`), `nombre`, `correo`, `codigo_institucional`, `rol` (`estudiante`, `docente`, `tecnico`, `admin`).
- **`public.laboratorios`**: catálogo oficial de aulas y laboratorios. 
- **`public.equipos`**: inventario de recursos (`codigo_inventario`, `nombre`, `tipo`, `laboratorio_id`, `estado`).

Para leer estos catálogos desde React sin duplicar consultas, importar `obtenerLaboratorios` y `obtenerEquipos` desde `src/services/catalogosService.js`.

### B. Convención de nombres por grupo

| Grupo | Módulo SIGELAB | `id` en `config.js` | Carpeta y componente principal | Controlador (`src/services/`) | Prefijo de tablas SQL |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | Objetos perdidos A | `objetos-perdidos` | `src/modules/objetos-perdidos/ObjetosPerdidos.jsx` | `objetosService.js` | `obj_registros`, `obj_solicitudes` |
| **2** | Objetos perdidos B | `objetos-perdidos` | `src/modules/objetos-perdidos/ObjetosPerdidos.jsx` | `objetosService.js` | `obj_custodia`, `obj_trazabilidad` |
| **3** | Préstamo de equipos A | `prestamos-a` | `src/modules/prestamos-a/PrestamosA.jsx` | `prestamosService.js` | `prest_prestamos` |
| **4** | Préstamo de equipos B | `prestamos-b` | `src/modules/prestamos-b/PrestamosB.jsx` | `prestamosService.js` | `prest_reservas` |
| **5** | Reporte anónimo de daños | `danos` | `src/modules/danos/ReporteDanos.jsx` | `danosService.js` | `danos_reportes` |
| **6** | Gestión de incidencias | `incidencias` | `src/modules/incidencias/Incidencias.jsx` | `incidenciasService.js` | `inc_incidencias`, `inc_acciones` |
| **7** | Espacios y laboratorios | `espacios` | `src/modules/espacios/EspaciosLab.jsx` | `espaciosService.js` | `esp_horarios`, `esp_solicitudes` |
| **8** | Soporte técnico | `soporte` | `src/modules/soporte/SoporteTecnico.jsx` | `soporteService.js` | `sop_solicitudes`, `sop_mensajes` |

*Todas las tablas propias deben activar `enable row level security` y definir políticas RLS explícitas.*

---

## 5. Paso a paso para integrarse al repositorio principal

### Paso 1: Clonar y crear rama exclusiva del grupo
```bash
git clone <URL-DEL-REPOSITORIO>
cd labfis-soporte
npm install
git checkout -b integracion/grupo-X
```

### Paso 2: Configurar variables de entorno locales
Crear `.env.local` en la raíz (este archivo **nunca** se sube a GitHub) con las credenciales del Supabase compartido:
```env
VITE_SUPABASE_URL=[https://TU-PROYECTO.supabase.co](https://TU-PROYECTO.supabase.co)
VITE_SUPABASE_PUBLISHABLE_KEY=TU_CLAVE_PUBLICABLE
```

### Paso 3: Agregar los archivos del módulo
1. Colocar el componente principal y subcomponentes dentro de `src/modules/<id>/`.
2. Crear el controlador de consultas a Supabase en `src/services/<modulo>Service.js`.
3. Guardar el script SQL de tablas y RLS en `supabase/0X_<modulo>.sql`.

### Paso 4: Conectar el módulo en `src/App.jsx`
Agregar únicamente en `src/App.jsx`:
```jsx
// 1. Importar el componente arriba
import MiModulo from './modules/<id>/MiModulo'

// 2. Registrarlo en el mapa MODULE_VIEWS
const MODULE_VIEWS = {
  soporte: SoporteTecnico,
  '<id>': MiModulo
}
```

### Paso 5: Subir rama y abrir Pull Request
```bash
git add src/modules/<id>/ src/services/ supabase/ src/App.jsx
git commit -m "feat(grupo-X): integra módulo <Nombre>"
git push -u origin integracion/grupo-X
```
Abrir un **Pull Request hacia `main`** indicando si el módulo requiere instalar alguna librería adicional (`npm install ...`).

---

## 6. Planificación de integración
1. **Fase 1 — Arquitectura base:** Repositorio único, estructura de carpetas, `config.js`, `App.jsx`, `catalogosService.js` y `00_tablas_compartidas.sql` ejecutado en Supabase.
2. **Fase 2 — Migración de BD:** Entrega y ejecución de los scripts SQL de cada módulo enlazados a las tablas maestras.
3. **Fase 3 — Integración por Pull Requests:** Cada equipo sube su rama, se revisan conflictos y se integra a `main`.
4. **Fase 4 — Pruebas de integración (Todos):** Validación conjunta de `npm run build`, navegación entre los 8 módulos y persistencia en PostgreSQL tras recargar.

---

## 7. Checklist obligatorio antes del merge (Definition of Done)
- [ ] `npm run build` compila sin errores.
- [ ] El módulo abre desde el menú lateral y desde la portada.
- [ ] No se modificaron archivos de otros grupos ni se subió `.env.local`.
- [ ] El script `.sql` tiene `create table if not exists` y políticas RLS activas.
- [ ] Los formularios validan campos obligatorios y persisten datos reales en Supabase tras recargar.