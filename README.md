# SICEB — Sistema de Indicadores sobre el Contexto de la Educación Básica

Sitio web de consulta de indicadores educativos y sociodemográficos de los 32 estados de la República Mexicana, con desagregación a nivel municipio y mapas temáticos interactivos. Producto derivado del proyecto CONACYT **SEB-2009-1 / 145891**, desarrollado por un equipo interdisciplinario de investigadores universitarios.

🔗 **Sitio en producción:** https://siceb.org

## Contenido

- Ficha de **31 indicadores** por estado y municipio (educación, demografía, contexto socioeconómico)
- **93 mapas cloropléticos** interactivos (amCharts 5): los 31 indicadores en tres granularidades de clasificación (3, 5 y 7 categorías)
- Consulta y descarga de datos por entidad federativa
- Interfaz responsiva, utilizable desde teléfono

## 💪 Fortalezas y cualidades innovadoras

### Rediseño responsivo sin reescribir el sitio

El sitio se generó en 2012 con CoffeeCup Visual Site Designer: **286 páginas** que comparten clases de ancho fijo en píxeles y cajas de posicionamiento absoluto, bajo el supuesto de una ventana de al menos 1280 px. Reescribirlas una por una no era viable.

En su lugar se añadió una **capa de compatibilidad** que no toca el HTML heredado:

- `css/responsive-overrides.css` se enlaza al final del `<head>` y reescribe ese mismo conjunto de clases para volver el layout fluido. Cada regla documenta *por qué* existe, no solo qué hace.
- `js/site-nav.js` y `js/site-lightbox.js` aplican **mejora progresiva**: leen el menú de FlexiCSSMenus y el `colorbox` que ya existen en el marcado y construyen en tiempo de carga sus equivalentes de Bootstrap 5 (navbar, accordion, modal). Si el JavaScript no corre, el menú original sigue ahí y sigue siendo usable — no es un reemplazo destructivo.

El diagnóstico fue tan importante como la solución. Dos ejemplos:

- El contenido no solo se recortaba en móvil: **no había forma de desplazarse hasta él**. La causa estaba en `CSSLayouts.css`, que aplica `overflow: hidden` a toda caja interna de layout — un truco de 2012 para contener floats, inofensivo a 1280 px y fatal a 360 px. Se sustituyó por `display: flow-root`, que crea el mismo contexto de formato en bloque sin recortar.
- El relleno horizontal se aplicaba a *cada* caja anidada, y el layout anida siete niveles: **168 px perdidos** solo en padding. En una pantalla de 360 px la columna de contenido quedaba en 166 px útiles.

### Modelo de datos genuinamente complejo

Desagregación geográfica estado→municipio (`cve_entf` + `municipio`) sobre una tabla de indicadores codificados (`indicadoresiceb`, columnas tipo `a1110`, `f11210`) replicada de forma consistente en las 32 entidades — un problema de jerarquía y series temporales que va más allá de un CRUD típico.

### Migración de Flash a amCharts 5, documentada en el historial de git

Cuando Adobe descontinuó Flash en 2020 el proyecto no quedó obsoleto: se migró la capa de visualización completa (`e85bc17`, `89a075b`) sin perder indicadores ni categorías de clasificación cloroplética. Hoy amCharts 5 sirve los 93 mapas en producción.

### Higiene de credenciales desde el diseño

Toda la capa de conexión (`Scripts/Cnx/*.php`) lee su configuración de variables de entorno (`.env`, nunca versionado) en vez de credenciales incrustadas — lo que permitió desplegar a Cloud SQL sin tocar una sola línea de código de conexión. `Scripts/Cnx/siceb_pdo.php` es además un punto de partida funcional para migrar de `mysqli` a PDO (prepared statements nativos, `PDO::ATTR_EMULATE_PREPARES = false`).

## Stack técnico

- **Backend:** PHP 8.2 + MySQLi (con base ya sentada para PDO)
- **Base de datos:** MySQL 8.0 (Cloud SQL en producción)
- **Frontend:** HTML/CSS heredado + capa responsiva propia, Bootstrap 5.3 para componentes interactivos, amCharts 5 para mapas y amCharts 3 para gráficas de indicadores
- **Infraestructura:** GCP — proyecto `siceb-org`
  - Compute Engine (VM `siceb-web`, Debian 12, Apache + PHP 8.2, zona `us-east1-b`)
  - Cloud SQL (MySQL 8.0, instancia `siceb-db`) vía Cloud SQL Auth Proxy sobre socket Unix
  - IP externa estática, DNS gestionado en proveedor conocido
  - HTTPS con Let's Encrypt (certbot + renovación automática por `certbot.timer`)

## Estructura del proyecto

```
├── Scripts/Cnx/                # Conexión a base de datos (mysqli + PDO), lee variables desde .env
├── sd/                         # Módulo de indicadores (fichas, consultas, exportación, mapas)
│   ├── indicadores.php         #   Ficha de indicadores por municipio
│   └── sigmapind.php           #   Selector de mapa por indicador y nº de categorías
├── maps/mexicojs/v5/           # 93 mapas cloropléticos amCharts 5 (ver nota de licenciamiento)
├── amcharts/                   # Librería de gráficas (v3, indicadores no geográficos)
├── includes/                   # Layouts y estilos heredados (CSS Layouts, FlexiCSSMenus)
├── css/
│   ├── responsive-overrides.css#   Capa de responsividad sobre el layout de 2012
│   └── bootstrap-overrides.css #   Tema Bootstrap con la paleta original de SICEB
├── js/
│   ├── site-nav.js             #   Navbar y accordion Bootstrap desde el marcado existente
│   └── site-lightbox.js        #   Modal Bootstrap en sustitución de colorbox
├── *.php / *.html              # Una página por estado (ags, bc, bcs, chih, ... , zac)
├── index.html                  # Página de inicio
├── estados.html                # Selector de estados
└── mapas.html                  # Selector de mapas por entidad
```

> **Nota de licenciamiento:** el módulo de mapas cloropléticos (amCharts 5) se excluye deliberadamente del repositorio público por el licenciamiento comercial de amCharts. Está desplegado y funcionando en la VM de forma independiente. Si se aprovisiona una VM nueva desde cero, ese módulo debe copiarse aparte.

## Créditos

Proyecto original financiado por CONACYT bajo la convocatoria SEB-2009-1, expediente 145891.
